import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const money = (n) =>
  'BDT ' +
  Number(n || 0).toLocaleString('en-BD', { maximumFractionDigits: 2 });

export function downloadPDF({
  month,
  income,
  expenses,
  incomes,
  transactions,
  categories,
  highest,
}) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const teal = [19, 184, 166];
  const navy = [23, 32, 51];
  const muted = [103, 115, 139];

  // Header Banner
  doc.setFillColor(...navy);
  doc.rect(0, 0, 210, 48, 'F');

  doc.setFillColor(...teal);
  doc.roundedRect(14, 13, 12, 12, 3, 3, 'F');

  doc.setTextColor(5, 45, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('F', 17.5, 21.5);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(23);
  doc.text('Finora', 31, 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(198, 210, 225);
  doc.text('PERSONAL FINANCE REPORT', 14, 33);
  doc.text(month, 196, 33, { align: 'right' });

  // Monthly Overview Section
  doc.setTextColor(...navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('Monthly overview', 14, 61);

  const cards = [
    ['Monthly income', money(income), [19, 184, 166]],
    ['Expenses', money(expenses), [231, 101, 101]],
    [
      'Net cash flow',
      money(incomes - expenses),
      incomes - expenses >= 0 ? teal : [231, 101, 101],
    ],
  ];

  cards.forEach((c, i) => {
    let x = 14 + i * 62.5;
    doc.setFillColor(246, 248, 252);
    doc.roundedRect(x, 67, 57, 25, 3, 3, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...muted);
    doc.text(c[0], x + 4, 75);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...c[2]);
    doc.text(c[1], x + 4, 85);
  });

  // Spending by Category Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...navy);
  doc.text('Spending by category', 14, 105);

  autoTable(doc, {
    startY: 110,
    head: [['Category', 'Transactions', 'Total spent', 'Share of expenses']],
    body: categories.map((c) => [
      c.name,
      String(c.count),
      money(c.amount),
      `${expenses ? Math.round((c.amount / expenses) * 100) : 0}%`,
    ]),
    theme: 'grid',
    headStyles: { fillColor: navy, textColor: 255, fontSize: 9 },
    bodyStyles: { fontSize: 9, cellPadding: 3 },
    alternateRowStyles: { fillColor: [247, 249, 252] },
    margin: { left: 14, right: 14 },
  });

  // Largest Expense Category
  let y = doc.lastAutoTable.finalY + 10;
  if (y > 235) {
    doc.addPage();
    y = 22;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...navy);
  doc.text('Largest expense category', 14, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...muted);
  doc.text(
    highest
      ? `${highest.name} — ${money(highest.amount)} (${
          expenses ? Math.round((highest.amount / expenses) * 100) : 0
        }% of spending)`
      : 'No expenses recorded for this period.',
    14,
    y + 7
  );

  // Transaction Details Table
  y += 17;
  if (y > 245) {
    doc.addPage();
    y = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...navy);
  doc.text('Transaction details', 14, y);

  autoTable(doc, {
    startY: y + 5,
    head: [['Date', 'Type', 'Category', 'Description', 'Amount']],
    body: transactions.slice(0, 500).map((t) => [
      new Date(t.date).toLocaleDateString('en-GB'),
      t.type,
      t.category,
      t.description || '—',
      money(t.amount),
    ]),
    theme: 'grid',
    headStyles: { fillColor: navy, textColor: 255, fontSize: 8 },
    bodyStyles: { fontSize: 7.5, cellPadding: 2.5 },
    columnStyles: { 3: { cellWidth: 55 } },
    margin: { left: 14, right: 14 },
    didDrawPage: () => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...muted);
      doc.text('Finora  •  developed by Jahid Hasan Shawon', 14, 289);
      doc.text(`Page ${doc.internal.getNumberOfPages()}`, 196, 289, {
        align: 'right',
      });
    },
  });

  doc.save(`Finora-Report-${month.replace(/\s+/g, '-')}.pdf`);
}