export const handlePrintDocument = (elementId: string, title: string = 'المستند الرسمي') => {
  const printContent = document.getElementById(elementId);
  if (!printContent) {
    window.print();
    return;
  }

  const win = window.open('', '_blank', 'width=900,height=700');
  if (!win) {
    window.print();
    return;
  }

  win.document.write(`
    <html dir="rtl" lang="ar">
      <head>
        <title>${title}</title>
        <style>
          body { font-family: 'Cairo', Tahoma, sans-serif; padding: 20px; color: #1e293b; background: #fff; direction: rtl; text-align: right; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; }
          th, td { border: 1px solid #cbd5e1; padding: 8px 12px; font-size: 13px; }
          th { background-color: #f1f5f9; color: #0f172a; font-weight: bold; }
          .text-center { text-align: center; }
          .font-mono { font-family: monospace; }
          .font-bold { font-weight: bold; }
          @page { size: A4; margin: 15mm; }
        </style>
      </head>
      <body>
        ${printContent.innerHTML}
        <script>
          window.onload = function() {
            window.print();
            window.close();
          };
        </script>
      </body>
    </html>
  `);
  win.document.close();
};
