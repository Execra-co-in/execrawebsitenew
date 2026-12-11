$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$srcPath = 'C:\Users\MOHIT PATWAL\Documents\execranewwebsite\public\images\execra-logo.jpg'
$outPath = 'C:\Users\MOHIT PATWAL\Documents\execranewwebsite\public\images\execra-logo.png'
$previewPath = 'C:\Users\MOHIT PATWAL\Documents\execranewwebsite\convert-logo-preview.png'

$code = @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public class LogoConverter
{
    public static void Convert(string srcPath, string outPath, string previewPath)
    {
        using (var src = new Bitmap(srcPath))
        {
            int w = src.Width;
            int h = src.Height;
            var rect = new Rectangle(0, 0, w, h);
            var srcData = src.LockBits(rect, ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
            int srcStride = Math.Abs(srcData.Stride);
            byte[] srcBytes = new byte[srcStride * h];
            Marshal.Copy(srcData.Scan0, srcBytes, 0, srcBytes.Length);
            src.UnlockBits(srcData);

            // Gradient stops (light palette for dark pill): white -> soft lavender -> light purple
            double[] stops = { 0.0, 0.45, 0.75, 1.0 };
            int[,] cols = {
                { 248, 247, 250 },  // #F8F7FA
                { 217, 195, 232 },  // #D9C3E8
                { 185, 140, 221 },  // #B98CDD
                { 163, 107, 196 }   // #A36BC4
            };

            byte[] alpha = new byte[w * h];
            int minX = w, minY = h, maxX = -1, maxY = -1;

            for (int y = 0; y < h; y++)
            {
                int rowOff = y * srcStride;
                for (int x = 0; x < w; x++)
                {
                    int i = rowOff + x * 3;
                    int b = srcBytes[i];
                    int g = srcBytes[i + 1];
                    int r = srcBytes[i + 2];

                    double lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
                    double ink = 255.0 - lum;
                    int a;
                    if (ink < 18) a = 0;
                    else
                    {
                        double v = (ink - 18) * 2.2;
                        a = v > 255 ? 255 : (int)v;
                    }
                    alpha[y * w + x] = (byte)a;
                    if (a > 12)
                    {
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                        if (y < minY) minY = y;
                        if (y > maxY) maxY = y;
                    }
                }
            }

            // Crop to content bbox with 8px padding
            int pad = 8;
            int cx0 = Math.Max(0, minX - pad);
            int cy0 = Math.Max(0, minY - pad);
            int cx1 = Math.Min(w - 1, maxX + pad);
            int cy1 = Math.Min(h - 1, maxY + pad);
            int cw = cx1 - cx0 + 1;
            int ch = cy1 - cy0 + 1;

            using (var dst = new Bitmap(cw, ch, PixelFormat.Format32bppArgb))
            {
                var dstRect = new Rectangle(0, 0, cw, ch);
                var dstData = dst.LockBits(dstRect, ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
                int dstStride = Math.Abs(dstData.Stride);
                byte[] dstBytes = new byte[dstStride * ch];

                for (int y = 0; y < ch; y++)
                {
                    int sy = cy0 + y;
                    for (int x = 0; x < cw; x++)
                    {
                        int sx = cx0 + x;
                        byte a = alpha[sy * w + sx];
                        double t = (double)sx / (w - 1);

                        // Interpolate gradient color at horizontal position t
                        int seg = 0;
                        while (seg < stops.Length - 2 && t > stops[seg + 1]) seg++;
                        double span = stops[seg + 1] - stops[seg];
                        double f = span > 0 ? (t - stops[seg]) / span : 0;
                        if (f < 0) f = 0;
                        if (f > 1) f = 1;
                        int rr = (int)Math.Round(cols[seg, 0] + f * (cols[seg + 1, 0] - cols[seg, 0]));
                        int gg = (int)Math.Round(cols[seg, 1] + f * (cols[seg + 1, 1] - cols[seg, 1]));
                        int bb = (int)Math.Round(cols[seg, 2] + f * (cols[seg + 1, 2] - cols[seg, 2]));

                        int di = y * dstStride + x * 4;
                        dstBytes[di] = (byte)bb;
                        dstBytes[di + 1] = (byte)gg;
                        dstBytes[di + 2] = (byte)rr;
                        dstBytes[di + 3] = a;
                    }
                }
                Marshal.Copy(dstBytes, 0, dstData.Scan0, dstBytes.Length);
                dst.UnlockBits(dstData);
                dst.Save(outPath, ImageFormat.Png);

                // Preview: composite on dark pill background (#050208 at 62% over mid-grey #6B6570) ~ #2A2530
                using (var preview = new Bitmap(cw, ch))
                {
                    using (var g = Graphics.FromImage(preview))
                    {
                        g.Clear(Color.FromArgb(42, 37, 48));
                        g.DrawImage(dst, 0, 0);
                    }
                    preview.Save(previewPath, ImageFormat.Png);
                }
            }
            Console.WriteLine("Cropped: " + cw + "x" + ch + " from " + w + "x" + h);
        }
    }
}
'@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing
[LogoConverter]::Convert($srcPath, $outPath, $previewPath)
Write-Host "Done: $outPath"
Write-Host "Preview: $previewPath"
