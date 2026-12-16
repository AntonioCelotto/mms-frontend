const appState = {
  currentView: "dashboard",
  selectedOrderId: 284,
  search: "",
  busy: false,
  flashMessage: "",
  filters: {
    department: "all",
    status: "all",
    payment: "all",
    priority: "all",
  },
  calendarFilters: {
    employee: "all",
    phase: "all",
  },
  draftOrder: {
    client: "Stella Tures",
    category: "Sartoria",
    priority: "Express",
    deposit: "Ricevuto",
    department: "Interno + controllo commercio",
    orderDate: "20 gennaio 2026",
    estimatedDelivery: "29 gennaio 2026",
    warehouseLink: "Magazzino MMS attivo",
    note: "Confermare etichette e inviare foto prima della spedizione.",
  },
  draftMaterials: [
    {
      product_name: "Tessuto 100% cotone",
      source_type: "mms",
      delivery_status: "consegnato",
      warehouse_status_note: "Collegato a magazzino",
      preorder_note: "Ricerca materiale attiva",
    },
    {
      product_name: "Etichetta composizione",
      source_type: "cliente",
      delivery_status: "non_consegnato",
      warehouse_status_note: "Inserimento manuale",
      preorder_note: "Attendere consegna cliente",
    },
  ],
  clientDraft: {},
  accountDraft: {
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    role: "viewer",
    skills: "",
  },
  assignmentDraft: {
    taskId: "",
    assignedUserId: "",
    plannedDate: "",
    calendarDay: "Lunedi'",
  },
  inventorySearch: "",
};

const fallbackAppData = {
  metrics: {
    openOrders: 85,
    activeOrders: 43,
    toStart: 17,
    urgent: 7,
    delays: 5,
    openPayments: 39,
    paymentValue: "160k",
    activeTasks: 124,
    completedMonth: 52,
  },
  orders: [
    {
      id: 284,
      client: "Stella Tures",
      category: "Sartoria",
      department: "Sartoria interna",
      route: "Interno",
      priority: "Express",
      status: "In lavorazione",
      payment: "Acconto",
      eta: "29 gen 2026",
      files: 3,
      summary: "Canotta stone wash con controllo etichetta finale",
      notes: "Inviare foto prima della spedizione",
      customerWindow: "3-5 feb 2026",
      orderDate: "20 gennaio 2026",
      estimatedDelivery: "29 gennaio 2026",
      warehouseLinked: true,
      clientVisibility: "Il cliente puo' vedere avanzamento confezione e stato materiali.",
    },
    {
      id: 455,
      client: "Family First",
      category: "Commercio",
      department: "Commercio",
      route: "Interno",
      priority: "Standard",
      status: "Materiali in arrivo",
      payment: "Non pagato",
      eta: "31 gen 2026",
      files: 2,
      summary: "Fornitura e controllo materiali per capsule prodotto",
      notes: "Tessuto jersey non ancora ricevuto",
      customerWindow: "31 gen-2 feb 2026",
      orderDate: "22 gennaio 2026",
      estimatedDelivery: "31 gennaio 2026",
      warehouseLinked: true,
      clientVisibility: "Il cliente vede solo conferma disponibilita' e consegna prevista.",
    },
    {
      id: 510,
      client: "Virtu Maison",
      category: "Sartoria",
      department: "Sartoria esterna",
      route: "Esterno",
      priority: "Standard",
      status: "Stand by",
      payment: "Saldo 30 gg",
      eta: "2 feb 2026",
      files: 1,
      summary: "Lavorazione su laboratorio esterno con revisione interna",
      notes: "In attesa conferma disponibilita' Elisabetta",
      customerWindow: "2-6 feb 2026",
      orderDate: "23 gennaio 2026",
      estimatedDelivery: "2 febbraio 2026",
      warehouseLinked: false,
      clientVisibility: "Il cliente vede stato lavorazione esterna e revisione finale.",
    },
    {
      id: 599,
      client: "Paglioni",
      category: "Commercio",
      department: "Commercio",
      route: "Interno",
      priority: "Express",
      status: "Preparazione spedizione",
      payment: "Saldato",
      eta: "25 gen 2026",
      files: 4,
      summary: "Consegna materiali e foto prodotto",
      notes: "Spedizione gia' prenotata",
      customerWindow: "25 gen 2026",
      orderDate: "19 gennaio 2026",
      estimatedDelivery: "25 gennaio 2026",
      warehouseLinked: true,
      clientVisibility: "Il cliente vede materiale pronto e spedizione prenotata.",
    },
    {
      id: 601,
      client: "Wildeside",
      category: "Sartoria",
      department: "Sartoria interna",
      route: "Interno",
      priority: "Standard",
      status: "Taglio",
      payment: "Acconto",
      eta: "4 feb 2026",
      files: 1,
      summary: "Taglio e confezione capsule interna",
      notes: "Task regolare senza blocchi",
      customerWindow: "4-8 feb 2026",
      orderDate: "24 gennaio 2026",
      estimatedDelivery: "4 febbraio 2026",
      warehouseLinked: true,
      clientVisibility: "Il cliente puo' seguire taglio, confezione e controllo finale.",
    },
    {
      id: 621,
      client: "DM8 SRLS",
      category: "Commercio",
      department: "Commercio",
      route: "Interno",
      priority: "Standard",
      status: "Da avviare",
      payment: "Non pagato",
      eta: "7 feb 2026",
      files: 0,
      summary: "Ordine in attesa di conferma materiale e acconto",
      notes: "Serve sblocco amministrativo",
      customerWindow: "7-10 feb 2026",
      orderDate: "24 gennaio 2026",
      estimatedDelivery: "7 febbraio 2026",
      warehouseLinked: true,
      clientVisibility: "Il cliente vede ordine inserito ma non ancora avviato.",
    },
  ],
  seamstresses: [
    { name: "Eleonora", role: "Cartamodelli e taglio", completed: 7, hours: 31, efficiency: "92%" },
    { name: "Olga", role: "Confezione", completed: 6, hours: 34, efficiency: "89%" },
    { name: "Roberta", role: "Taglio part-time", completed: 4, hours: 15, efficiency: "95%" },
    { name: "Amel", role: "Confezione", completed: 5, hours: 28, efficiency: "87%" },
  ],
  departments: [
    {
      id: "interna",
      name: "Sartoria interna",
      activeOrders: 43,
      activeTasks: 74,
      load: 72,
      note: "3 task a rischio, 1 assenza segnalata",
    },
    {
      id: "esterna",
      name: "Sartoria esterna",
      activeOrders: 12,
      activeTasks: 18,
      load: 58,
      note: "2 conferme pendenti, 1 ritardo tessuti",
    },
    {
      id: "commercio",
      name: "Commercio",
      activeOrders: 30,
      activeTasks: 32,
      load: 64,
      note: "4 ordini senza ETA completa",
    },
  ],
  alerts: [
    {
      orderId: 510,
      title: "Ordine #510 - conferma laboratorio esterno",
      detail: "Manca la disponibilita' definitiva di Elisabetta per bloccare la consegna.",
    },
    {
      orderId: 455,
      title: "Ordine #455 - materiale mancante",
      detail: "Il tessuto jersey non e' ancora ricevuto. Rischio slittamento sul task taglio.",
    },
    {
      orderId: 284,
      title: "Ordine #284 - saldo non chiuso",
      detail: "Produzione quasi completata, ma pagamento ancora in stato acconto.",
    },
    {
      orderId: 621,
      title: "Commercio - ordini senza data completa",
      detail: "La demo mette in evidenza gli ordini da completare prima di promettere la consegna.",
    },
  ],
  payments: [
    {
      orderId: 284,
      client: "Stella Tures",
      mode: "Acconto ricevuto",
      detail: "Saldo prima consegna",
      due: "29 gen",
      state: "Da sollecitare",
    },
    {
      orderId: 510,
      client: "Virtu Maison",
      mode: "Saldo 30 gg",
      detail: "Cliente autorizzato",
      due: "2 mar",
      state: "Monitorare",
    },
    {
      orderId: 455,
      client: "Family First",
      mode: "Non pagato",
      detail: "Attesa acconto",
      due: "Prima avvio",
      state: "Blocco avvio",
    },
    {
      orderId: 599,
      client: "Paglioni",
      mode: "Saldato",
      detail: "Pronto evasione",
      due: "Confermato",
      state: "Ok chiusura",
    },
  ],
  orderTasks: {
    284: [
      { name: "Cartamodello canotta", phase: "Cartamodello", team: "Sartoria interna - Eleonora", hours: "3,0 h", time: "21 gen 08:00", state: "Completato", calendarDay: "Lunedi'" },
      { name: "Taglio tessuto", phase: "Taglio", team: "Sartoria interna - Roberta", hours: "2,0 h", time: "22 gen 08:00", state: "Completato", calendarDay: "Martedi'" },
      { name: "Confezione finale", phase: "Confezione", team: "Sartoria interna - Olga", hours: "8,0 h", time: "23 gen 08:00", state: "In corso", calendarDay: "Mercoledi'" },
      { name: "Controllo etichetta", phase: "Materiale", team: "Commercio - Coordinamento interno", hours: "0,5 h", time: "24 gen 11:00", state: "Da confermare", calendarDay: "Giovedi'" },
    ],
    455: [
      { name: "Ricezione jersey", phase: "Materiale", team: "Commercio - Fornitore", hours: "n/d", time: "In attesa", state: "Da confermare", calendarDay: "Martedi'" },
      { name: "Controllo materiali", phase: "Materiale", team: "Commercio - Team interno", hours: "1,0 h", time: "Dopo ricezione", state: "Da avviare", calendarDay: "Venerdi'" },
    ],
    510: [
      { name: "Prenotazione laboratorio", phase: "Confezione", team: "Sartoria esterna - Elisabetta", hours: "n/d", time: "Da confermare", state: "Stand by", calendarDay: "Giovedi'" },
      { name: "Revisione finale interna", phase: "Confezione", team: "Sartoria interna - Amel", hours: "3,0 h", time: "Dopo rientro", state: "Da avviare", calendarDay: "Giovedi'" },
    ],
  },
  orderMaterials: {
    284: [
      { material: "Tessuto 100% cotone", source: "MMS", warehouse: "Disponibile in magazzino", delivery: "Consegnato", preorder: "Rinnovo rotolo 14 metri" },
      { material: "Tessuto costina per colli", source: "MMS", warehouse: "Disponibile in magazzino", delivery: "Consegnato", preorder: "Nessun riordino" },
      { material: "Etichetta composizione", source: "Cliente", warehouse: "Inserimento manuale", delivery: "Non consegnato", preorder: "Attendere invio cliente" },
    ],
    455: [
      { material: "Jersey capsule", source: "MMS", warehouse: "In arrivo da fornitore", delivery: "Non consegnato", preorder: "Ordine materiale aperto" },
      { material: "Pack accessori cliente", source: "Cliente", warehouse: "Inserimento manuale", delivery: "Consegnato", preorder: "Ricevuto in showroom" },
    ],
  },
  orderTimeline: {
    284: [
      { date: "20 gen", title: "Ordine creato da preventivo", detail: "Confermato cliente e registrato acconto." },
      { date: "21 gen", title: "Task cartamodello assegnato", detail: "Pianificato su Eleonora dalle 08:00 alle 11:00." },
      { date: "22 gen", title: "Taglio completato", detail: "Task chiuso nei tempi previsti." },
      { date: "oggi", title: "Confezione in corso", detail: "Stimata fine giornata con controllo etichetta ancora aperto." },
    ],
    455: [
      { date: "oggi", title: "Ordine fermo in ricezione materiale", detail: "Serve arrivo jersey per proseguire." },
    ],
    510: [
      { date: "oggi", title: "Stand by su laboratorio", detail: "In attesa slot e conferma disponibilita'." },
    ],
  },
  clients: [
    {
      name: "Stella Tures",
      trust: "Affidabilita' alta",
      email: "produzione@stellatures.it",
      paymentRule: "Acconto + saldo pre-consegna",
      workType: "Sartoria premium e capsule a piccola tiratura",
      note: "Richiede foto prima di approvare la spedizione finale.",
      orders: [284, 250, 45],
      tags: ["Pagamenti puntuali", "Feedback rapido", "Lavorazioni interne frequenti"],
    },
    {
      name: "Virtu Maison",
      trust: "Affidabilita' medio alta",
      email: "operations@virtumaison.it",
      paymentRule: "Saldo 30 giorni",
      workType: "Sartoria esterna con verifica finale interna",
      note: "Gestione piu' elastica sui pagamenti, ma richiede conferme rapide.",
      orders: [510],
      tags: ["Laboratori esterni", "Clienti premium"],
    },
  ],
  calendar: [
    {
      day: "Lunedi'",
      date: "22 gennaio",
      slots: [
        { orderId: 284, phase: "Cartamodello", title: "Cartamodello", owner: "Eleonora", time: "08:00-11:00" },
        { orderId: 601, phase: "Taglio", title: "Revisione taglio", owner: "Roberta", time: "14:00-16:00" },
      ],
    },
    {
      day: "Martedi'",
      date: "23 gennaio",
      slots: [
        { orderId: 284, phase: "Taglio", title: "Taglio", owner: "Roberta", time: "08:00-10:00" },
        { orderId: 455, phase: "Cartamodello", title: "Campionatura", owner: "Samuele", time: "11:00-13:30" },
      ],
    },
    {
      day: "Mercoledi'",
      date: "24 gennaio",
      slots: [{ orderId: 284, phase: "Confezione", title: "Confezione", owner: "Olga", time: "08:00-17:00" }],
    },
    {
      day: "Giovedi'",
      date: "25 gennaio",
      slots: [
        { orderId: 510, phase: "Confezione", title: "Revisione interna", owner: "Amel", time: "09:00-12:00" },
        { orderId: 621, phase: "Cartamodello", title: "Etichette", owner: "Eleonora", time: "15:00-16:30" },
      ],
    },
    {
      day: "Venerdi'",
      date: "26 gennaio",
      slots: [
        { orderId: 455, phase: "Confezione", title: "Chiusura task", owner: "Olga", time: "08:30-11:30" },
        { orderId: 284, phase: "Confezione", title: "Controllo finale", owner: "Direzione", time: "12:00-12:30" },
      ],
    },
  ],
  inventory: [
    { sku: "MMS-TEX-001", product: "Tessuto 100% cotone", category: "Tessuti", available: "48 mt", reserved: "12 mt", status: "Disponibile", reorder: "Soglia ok" },
    { sku: "MMS-TEX-014", product: "Costina per colli", category: "Accessori", available: "9 mt", reserved: "3 mt", status: "Disponibile", reorder: "Preordine suggerito" },
    { sku: "MMS-ETI-008", product: "Etichetta composizione", category: "Etichette", available: "0", reserved: "0", status: "Da cliente", reorder: "Attesa consegna cliente" },
    { sku: "MMS-JER-021", product: "Jersey capsule", category: "Tessuti", available: "0", reserved: "10 mt", status: "In arrivo", reorder: "Ordine aperto a fornitore" },
  ],
  accounts: [
    { role: "Visualizzatore", name: "Marta Tures", phone: "333 1002001", email: "marta@stellatures.it", skills: "Vista lavorazione cliente, approvazioni" },
    { role: "Visualizzatore", name: "Nicola Bianchi", phone: "333 1002002", email: "nicola@mms.it", skills: "Controllo ordini, consultazione planning" },
    { role: "Visualizzatore", name: "Rosmery Diaz", phone: "333 1002003", email: "rosmery@mms.it", skills: "Confezione, avanzamento lavori" },
    { role: "Visualizzatore", name: "Olga Petrenko", phone: "333 1002004", email: "olga@mms.it", skills: "Confezione, controllo task" },
    { role: "Visualizzatore", name: "Samuele Gori", phone: "333 1002005", email: "samuele@mms.it", skills: "Cartamodello, taglio" },
    { role: "Visualizzatore", name: "Cliente Portal", phone: "n/d", email: "cliente@portal.mms", skills: "Vista lavorazione cliente" },
    { role: "Amministratore", name: "Antonio Celotto", phone: "333 1002100", email: "antonio@mms.it", skills: "Supervisione ordini, dashboard, modifiche" },
    { role: "Amministratore", name: "Matteo Rossi", phone: "333 1002101", email: "matteo@mms.it", skills: "Produzione, calendario, laboratori" },
    { role: "Amministratore", name: "Mara Abbracchio", phone: "333 1002102", email: "mara@mms.it", skills: "AI, preventivi, configurazioni" },
    { role: "Amministratore", name: "Admin MMS", phone: "333 1002103", email: "admin@mms.it", skills: "Permessi, magazzino, pagamenti" },
  ],
  aiFeed: [
    {
      type: "user",
      title: "Input ordine / brief",
      body:
        "Canotta stone wash con sporco giromanica, etichetta composizione, due pezzi, consegna rapida e approvazione foto prima di spedizione.",
    },
    {
      type: "ai",
      title: "Classificazione proposta",
      body:
        "Sartoria interna per cartamodello, taglio e confezione. Commercio per verifica etichetta e controllo finale allegati.",
    },
    {
      type: "ai",
      title: "Task suggeriti",
      body:
        "1. Cartamodello 3h. 2. Taglio 2h. 3. Confezione 8h. 4. Check etichetta 0,5h.",
    },
    {
      type: "ai",
      title: "Alert contestuale",
      body:
        "Meglio comunicare al cliente una finestra di 5-6 giorni oltre la data interna per assorbire eventuali ritardi sul controllo finale.",
    },
  ],
};

let appData = fallbackAppData;

function setBusy(value) {
  appState.busy = value;
  renderApp();
}

function setFlashMessage(message) {
  appState.flashMessage = message;
  renderApp();
  if (message) {
    window.setTimeout(() => {
      if (appState.flashMessage === message) {
        appState.flashMessage = "";
        renderApp();
      }
    }, 3000);
  }
}

async function refreshBootstrap() {
  const response = await fetch("/api/bootstrap");
  if (!response.ok) {
    throw new Error("Bootstrap non disponibile");
  }
  const payload = await response.json();
  if (!Array.isArray(payload?.orders)) throw new Error("Archivio ordini non valido");
  appData = { ...fallbackAppData, ...payload };
  if (!appData.orders.some((order) => String(order.id) === String(appState.selectedOrderId))) {
    appState.selectedOrderId = appData.orders[0]?.id ?? null;
  }
}

async function saveDraftOrder() {
  const materials = appState.draftMaterials.filter((item) => item.product_name.trim());

  const departmentMap = {
    "interno + controllo commercio": "Sartoria interna",
    interno: "Sartoria interna",
    esterno: "Sartoria esterna",
    commercio: "Commercio",
  };
  const departmentKey = (appState.draftOrder.department || "").trim().toLowerCase();
  const department = departmentMap[departmentKey] || appState.draftOrder.department || "Sartoria interna";

  setBusy(true);
  try {
    const orderResponse = await fetch("/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client: appState.draftOrder.client,
        category: appState.draftOrder.category,
        priority: appState.draftOrder.priority,
        department,
        order_date: appState.draftOrder.orderDate,
        estimated_delivery_date: appState.draftOrder.estimatedDelivery,
        warehouse_linked: (appState.draftOrder.warehouseLink || "").toLowerCase().includes("magazzino"),
        note: appState.draftOrder.note,
        client_visibility_note: "Cliente vede avanzamento base",
        deposit_status: appState.draftOrder.deposit,
        source_quote_number: appState.draftOrder.sourceQuoteNumber || null,
        subtotal: Number(appState.draftOrder.subtotal || 0),
        discount_type: appState.draftOrder.discountType || "none",
        discount_value: Number(appState.draftOrder.discountValue || 0),
      }),
    });
    if (!orderResponse.ok) {
      const error = await orderResponse.json().catch(() => ({}));
      throw new Error(error.error || "Salvataggio ordine non riuscito");
    }
    const created = await orderResponse.json();
    const orderId = created.order.id;

    await fetch("/api/save-materials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_id: orderId, materials }),
    });

    await refreshBootstrap();
    appState.selectedOrderId = orderId;
    appState.currentView = "order-detail";
    setFlashMessage(`Ordine #${orderId} salvato correttamente`);
  } catch (error) {
    setFlashMessage(error.message || "Errore durante il salvataggio dell'ordine");
  } finally {
    appState.busy = false;
    renderApp();
  }
}

async function saveClientDraft() {
  const client = getClientForSelectedOrder();
  if (!client?.id) {
    setFlashMessage("Cliente non disponibile");
    return;
  }
  setBusy(true);
  try {
    const response = await fetch("/api/update-client", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: client.id,
        email: appState.clientDraft.email,
        phone: appState.clientDraft.phone,
        payment_terms: appState.clientDraft.paymentRule,
        notes: appState.clientDraft.note,
        visibility_enabled: !!appState.clientDraft.visibilityEnabled,
      }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Salvataggio cliente non riuscito");
    }
    await refreshBootstrap();
    setFlashMessage("Cliente aggiornato");
  } catch (error) {
    setFlashMessage(error.message || "Errore nel salvataggio cliente");
  } finally {
    appState.busy = false;
    renderApp();
  }
}

async function registerPaymentForSelectedOrder() {
  const order = getSelectedOrder();
  if (!order?.id) return;
  setBusy(true);
  try {
    const response = await fetch("/api/register-payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order_id: order.id,
        payment_type: "saldo",
        status: "pagato",
        due_date: order.estimatedDelivery,
        paid_date: "oggi",
        notes: "Incasso registrato dalla UI",
      }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Registrazione pagamento non riuscita");
    }
    await refreshBootstrap();
    setFlashMessage(`Pagamento registrato per ordine #${order.id}`);
  } catch (error) {
    setFlashMessage(error.message || "Errore nella registrazione pagamento");
  } finally {
    appState.busy = false;
    renderApp();
  }
}

async function saveAccountDraft() {
  setBusy(true);
  try {
    const response = await fetch("/api/create-account", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: appState.accountDraft.first_name,
        last_name: appState.accountDraft.last_name,
        phone: appState.accountDraft.phone,
        email: appState.accountDraft.email,
        role: appState.accountDraft.role,
        skills: appState.accountDraft.skills.split(",").map((item) => item.trim()).filter(Boolean),
      }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Creazione account non riuscita");
    }
    await refreshBootstrap();
    appState.accountDraft = { first_name: "", last_name: "", phone: "", email: "", role: "viewer", skills: "" };
    setFlashMessage("Account creato");
  } catch (error) {
    setFlashMessage(error.message || "Errore nella creazione account");
  } finally {
    appState.busy = false;
    renderApp();
  }
}

async function saveTaskAssignment() {
  const taskId = Number(appState.assignmentDraft.taskId);
  const assignedUserId = Number(appState.assignmentDraft.assignedUserId);
  if (!taskId || !assignedUserId) {
    setFlashMessage("Seleziona task e dipendente");
    return;
  }
  setBusy(true);
  try {
    const response = await fetch("/api/assign-task", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        task_id: taskId,
        assigned_user_id: assignedUserId,
        planned_date: appState.assignmentDraft.plannedDate || null,
        calendar_day_label: appState.assignmentDraft.calendarDay || null,
        notes: "Assegnazione aggiornata dalla UI",
      }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Assegnazione non riuscita");
    }
    await refreshBootstrap();
    setFlashMessage("Assegnazione calendario salvata");
  } catch (error) {
    setFlashMessage(error.message || "Errore nell'assegnazione");
  } finally {
    appState.busy = false;
    renderApp();
  }
}

async function updateTaskFromUi(taskId, nextStatus) {
  setBusy(true);
  try {
    const response = await fetch("/api/update-task-status", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        task_id: taskId,
        status: nextStatus,
        notes: `Aggiornato dalla UI in stato ${nextStatus}`,
      }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Aggiornamento task non riuscito");
    }
    await refreshBootstrap();
    setFlashMessage("Task aggiornato");
  } catch (error) {
    setFlashMessage(error.message || "Errore durante l'aggiornamento del task");
  } finally {
    appState.busy = false;
    renderApp();
  }
}

function getStatusClass(status) {
  const normalized = status.toLowerCase();
  if (
    normalized.includes("evaso") ||
    normalized.includes("saldato") ||
    normalized.includes("ok") ||
    normalized.includes("completato")
  ) {
    return "done";
  }
  if (
    normalized.includes("stand") ||
    normalized.includes("sollecitare") ||
    normalized.includes("blocco") ||
    normalized.includes("confermare")
  ) {
    return "hold";
  }
  return "progress";
}

function getPriorityClass(priority) {
  return priority && priority.toLowerCase() === "express" ? "priority-express" : "priority-standard";
}

function renderPriorityBadge(priority) {
  return `<span class="priority-badge ${getPriorityClass(priority)}">${priority}</span>`;
}

function navigate(view, orderId) {
  appState.currentView = view;
  if (orderId) appState.selectedOrderId = orderId;
  renderApp();
}

function getSelectedOrder() {
  const selectedId = Number(appState.selectedOrderId || 0);
  if (!selectedId) return null;
  // API and DOM values can arrive once as strings and once as numbers. The
  // previous strict comparison silently fell back to the first order, causing
  // edits (including new tasks) to be attached to the wrong order.
  return appData.orders.find((order) => Number(order.id) === selectedId) || null;
}

function getSelectedOrderMaterials() {
  return appData.orderMaterials[appState.selectedOrderId] || [];
}

function getCalendarEmployees() {
  return ["all", ...new Set(appData.calendar.flatMap((day) => day.slots.map((slot) => slot.owner)))];
}

function getCalendarPhases() {
  return ["all", "Cartamodello", "Taglio", "Confezione"];
}

function filterCalendarSlots(slots) {
  return slots.filter((slot) => {
    const byEmployee =
      appState.calendarFilters.employee === "all" || slot.owner === appState.calendarFilters.employee;
    const byPhase =
      appState.calendarFilters.phase === "all" || slot.phase === appState.calendarFilters.phase;
    return byEmployee && byPhase;
  });
}

function filterOrders() {
  const query = appState.search.trim().toLowerCase();
  return appData.orders.filter((order) => {
    const matchesSearch =
      !query ||
      `${order.id} ${order.client} ${order.department} ${order.payment} ${order.status}`
        .toLowerCase()
        .includes(query);

    const matchesDepartment =
      appState.filters.department === "all" || orderArchiveCategory(order) === appState.filters.department;
    const matchesStatus =
      appState.filters.status === "all" || orderArchiveFilterValue("status", order) === orderArchiveFilterKey("status", appState.filters.status);
    const matchesPayment =
      appState.filters.payment === "all" || orderArchiveFilterValue("payment", order) === orderArchiveFilterKey("payment", appState.filters.payment);
    const matchesPriority =
      appState.filters.priority === "all" || orderArchiveFilterValue("priority", order) === orderArchiveFilterKey("priority", appState.filters.priority);

    return matchesSearch && matchesDepartment && matchesStatus && matchesPayment && matchesPriority;
  });
}

function getClientForSelectedOrder() {
  const order = getSelectedOrder();
  return appData.clients.find((client) => client.name === order.client) || appData.clients[0];
}

function ensureClientDraft() {
  const client = getClientForSelectedOrder();
  if (!client) return;
  if (appState.clientDraft.id !== client.id) {
    appState.clientDraft = {
      id: client.id,
      email: client.email || "",
      phone: client.phone || "",
      paymentRule: client.paymentRule || "",
      note: client.note || "",
      visibilityEnabled: !!client.visibilityEnabled,
    };
  }
}

function renderNavButton(item) {
  return `
    <button class="${appState.currentView === item.id ? "active" : ""}" data-nav="${item.id}">
      <strong>${item.label}</strong>
      <span>${item.caption}</span>
    </button>
  `;
}

function renderDashboard() {
  const topOrders = appData.orders.slice(0, 4);
  return `
    <section class="view ${appState.currentView === "dashboard" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Controllo operativo della giornata</h2>
          <p>Una dashboard per direzione e coordinamento: cosa e' aperto, cosa e' a rischio e quali reparti hanno bisogno di attenzione subito.</p>
        </div>
        <div class="screen-actions">
          <div class="ghost-pill">Ultimo aggiornamento 09:12</div>
          <button class="action-pill" data-open="calendar">Apri planning settimana</button>
        </div>
      </div>

      <div class="hero-band">
        <div class="hero-panel surface">
          <div class="surface-inner">
            <strong>Dal foglio operativo a una cabina di regia unica per ordini, reparti e consegne.</strong>
            <p>Questa base front-end trasforma il processo attuale in un'app navigabile, con una sola fonte dati e viste dedicate per chi coordina, produce o controlla i pagamenti.</p>
            <div class="hero-pills">
              <span>Ordini unificati</span>
              <span>Pianificazione reparto</span>
              <span>Pagamenti collegati</span>
              <span>AI assistiva</span>
            </div>
          </div>
        </div>
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Messaggio chiave</h3>
                <p>Cosa il cliente deve percepire appena entra.</p>
              </div>
            </div>
            <div class="alert-list">
              <div class="alert-item">
                <strong>Tutto parte da un solo ordine</strong>
                <span>La stessa base dati alimenta reparto, cliente, pagamenti e planning senza copie manuali.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="kpi-row">
        <div class="kpi surface"><small>Ordini aperti</small><strong>${appData.metrics.openOrders}</strong><span>${appData.metrics.activeOrders} in lavorazione, ${appData.metrics.toStart} da avviare</span></div>
        <div class="kpi surface"><small>Urgenti</small><strong>${appData.metrics.urgent}</strong><span>2 richiedono conferma da laboratorio esterno</span></div>
        <div class="kpi surface"><small>Ritardi</small><strong>${appData.metrics.delays}</strong><span>3 interni, 2 legati a fornitori esterni</span></div>
        <div class="kpi surface"><small>Incassi aperti</small><strong>${appData.metrics.paymentValue}</strong><span>${appData.metrics.openPayments} ordini con acconto o saldo ancora aperto</span></div>
        <div class="kpi surface"><small>Task attivi</small><strong>${appData.metrics.activeTasks}</strong><span>taglio, confezione, stampa e laboratori</span></div>
        <div class="kpi surface"><small>Evasi mese</small><strong>${appData.metrics.completedMonth}</strong><span>con media evasione di 4,2 giorni</span></div>
      </div>

      <div class="layout-2">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Ordini prioritari</h3>
                <p>Le lavorazioni che oggi spostano davvero il planning.</p>
              </div>
              <div class="ghost-pill">Filtro: settimana corrente</div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>N. ordine</th>
                  <th>Cliente</th>
                  <th>Reparto</th>
                  <th>Priorita'</th>
                  <th>Consegna</th>
                  <th>Stato</th>
                </tr>
              </thead>
              <tbody>
                ${topOrders
                  .map(
                    (order) => `
                  <tr data-order="${order.id}" class="clickable-row">
                    <td>${order.sourceQuoteNumber || order.source_quote_number || `#${order.id}`}</td>
                    <td>${order.client}</td>
                    <td>${order.department}</td>
                    <td>${renderPriorityBadge(order.priority)}</td>
                    <td>${order.eta}</td>
                    <td><span class="table-status ${getStatusClass(order.status)}">${order.status}</span></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Attenzioni operative</h3>
                <p>Le eccezioni che oggi meritano una regia piu' chiara.</p>
              </div>
            </div>
            <div class="alert-list">
              ${appData.alerts
                .map(
                  (alert) => `
                <div class="alert-item" data-order="${alert.orderId}">
                  <strong>${alert.title}</strong>
                  <span>${alert.detail}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <div class="section-title">
            <div>
              <h3>Monitor reparto</h3>
              <p>Un solo archivio ordini, tre viste di lavoro realmente operative.</p>
            </div>
          </div>
          <div class="dept-strip">
            ${appData.departments
              .map(
                (dept) => `
              <div class="dept-row">
                <div class="dept-name">
                  <strong>${dept.name}</strong>
                  <span>${dept.activeOrders} ordini attivi, ${dept.activeTasks} task aperti</span>
                </div>
                <div>
                  <strong>Carico</strong>
                  <div class="mini-progress"><div style="width:${dept.load}%"></div></div>
                </div>
                <div class="mini-meta">${dept.note}</div>
                <button class="action-pill" data-open="calendar">Apri reparto</button>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <div class="section-title">
            <div>
              <h3>Operato delle sarte</h3>
              <p>Una lettura giornaliera del lavoro prodotto da cartamodello, taglio e confezione.</p>
            </div>
            <div class="ghost-pill">Focus produttivita'</div>
          </div>
          <div class="ledger-list">
            ${appData.seamstresses
              .map(
                (person) => `
              <div class="ledger-row">
                <div>
                  <strong>${person.name}</strong>
                  <div class="muted">${person.role}</div>
                </div>
                <div>${person.completed} task chiusi<br /><span class="muted">${person.hours} ore allocate</span></div>
                <div>Efficienza ${person.efficiency}</div>
                <div><button class="mini-btn" data-open="calendar">Apri planning</button></div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function orderArchiveCategory(order) {
  // Category is shared server data; a missing task assignment is not a category.
  return String(order.category || "").trim() || String(order.department || "").trim() || "Da assegnare";
}

function orderArchiveDepartmentOptions() {
  // Configuration is shared by every account. Browser drafts and the current
  // set of tasks must never decide which departments appear in this filter.
  const configured = (Array.isArray(appData.departments) ? appData.departments : [])
    .map((department) => String(typeof department === "string" ? department : department?.name || "").trim())
    .filter(Boolean);
  const names = configured.length ? configured : ["Sartoria interna", "Sartoria esterna", "Commercio"];
  return ["all", "Da assegnare", ...new Set(names.filter((name) => name !== "Da assegnare" && name !== "all"))];
}

function orderArchiveFilterKey(field, value) {
  const key = String(value ?? "").trim().toLowerCase().replace(/[\s_]+/g, "_");
  if (field !== "status") return key;
  // Display labels differ between bootstrap (.title()) and the detail editor.
  // Compare the saved status code, never capitalization or a browser-only label.
  const aliases = {
    in_corso: "in_produzione", in_lavorazione: "in_produzione",
    completata: "completato", evaso: "completato", evasa: "completato",
    stand_by: "sospeso", annullata: "annullato",
  };
  return aliases[key] || key;
}

function orderArchiveFilterValue(field, order) {
  return orderArchiveFilterKey(field, field === "status" ? order.statusKey || order.status : order[field]);
}

function orderArchiveFilterOptions(field) {
  return ["all", ...new Set(appData.orders.map((order) => orderArchiveFilterValue(field, order)).filter(Boolean))];
}

function orderArchiveFilterLabel(field, value) {
  if (field === "department") return value === "all" ? "Tutte le categorie" : value;
  const labels = {
    all: "tutti", da_avviare: "Da avviare", in_produzione: "In produzione",
    completato: "Completato", sospeso: "Sospeso", annullato: "Annullato",
    da_pagare: "Da pagare", pagato: "Pagato", parziale: "Parziale",
    standard: "Standard", urgente: "Urgente",
  };
  const key = orderArchiveFilterKey(field, value);
  const text = key.replace(/_/g, " ");
  return labels[key] || text.charAt(0).toUpperCase() + text.slice(1);
}

function renderOrders() {
  const departments = orderArchiveDepartmentOptions();
  if (!departments.includes(appState.filters.department)) appState.filters.department = "all";
  const statuses = orderArchiveFilterOptions("status");
  const payments = orderArchiveFilterOptions("payment");
  const priorities = orderArchiveFilterOptions("priority");
  for (const [field, options] of [["status", statuses], ["payment", payments], ["priority", priorities]]) {
    const key = orderArchiveFilterKey(field, appState.filters[field]);
    appState.filters[field] = options.includes(key) ? key : "all";
  }
  const orders = filterOrders();

  function renderFilterSelect(key, options) {
    return `
      <select class="filter-chip" data-filter="${key}" ${key === "department" ? 'aria-label="Categoria ordine" title="Filtra per categoria dell’ordine, anche senza task assegnate"' : ""}>
        ${options
          .map(
            (option) => `
          <option value="${option}" ${appState.filters[key] === option ? "selected" : ""}>
            ${orderArchiveFilterLabel(key, option)}
          </option>
        `
          )
          .join("")}
      </select>
    `;
  }

  return `
    <section class="view ${appState.currentView === "orders" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Archivio ordini unificato</h2>
          <p>Un'unica vista per cercare, filtrare e aprire gli ordini senza duplicazioni tra reparti e senza perdita di contesto.</p>
        </div>
        <div class="screen-actions">
          <div class="ghost-pill">660 ordini storici rilevati</div>
          <button class="action-pill">Esporta vista</button>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <div class="filter-row">
            <div class="filter-chip">Ricerca attiva: ${appState.search || "nessun filtro testuale"}</div>
            ${renderFilterSelect("department", departments)}
            ${renderFilterSelect("status", statuses)}
            ${renderFilterSelect("priority", priorities)}
            ${renderFilterSelect("payment", payments)}
            <div class="filter-chip">Periodo: ultimi 30 giorni</div>
          </div>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <table>
            <thead>
              <tr>
                <th>N. ordine</th>
                <th>Cliente</th>
                <th>Categoria</th>
                <th>Reparto</th>
                <th>Priorita'</th>
                <th>Stato ordine</th>
                <th>Pagamento</th>
                <th>Consegna stimata</th>
                <th>Allegati</th>
                <th>Azioni</th>
              </tr>
            </thead>
            <tbody>
              ${
                orders.length
                  ? orders
                      .map(
                        (order) => `
                    <tr>
                      <td>${order.sourceQuoteNumber || order.source_quote_number || `#${order.id}`}</td>
                      <td>${order.client}</td>
                      <td>${order.category}</td>
                      <td>${order.department}</td>
                      <td>${renderPriorityBadge(order.priority)}</td>
                      <td><span class="table-status ${getStatusClass(order.status)}">${order.status}</span></td>
                      <td>${order.payment}</td>
                      <td>${order.eta}</td>
                      <td>${order.files} file</td>
                      <td>
                        <div class="pill-row">
                          <button class="mini-btn" data-detail="${order.id}">Apri</button>
                          <button class="mini-btn" data-detail="${order.id}">Nota</button>
                        </div>
                      </td>
                    </tr>
                  `
                      )
                      .join("")
                  : `<tr><td colspan="10"><div class="empty-state">Nessun ordine corrisponde ai filtri attuali.</div></td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderOrderDetail() {
  const order = getSelectedOrder();
  const tasks = appData.orderTasks[order.id] || [];
  const materials = getSelectedOrderMaterials();
  return `
    <section class="view ${appState.currentView === "order-detail" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Ordine ${order.sourceQuoteNumber || order.source_quote_number || `#${order.id}`} - ${order.client}</h2>
          <p>L'ordine diventa il centro operativo dove produzione, amministrazione e file restano collegati.</p>
        </div>
        <div class="screen-actions">
          <div class="ghost-pill">Priorita': ${renderPriorityBadge(order.priority)}</div>
          <button class="action-pill" data-action="refresh-order">Aggiorna stato</button>
        </div>
      </div>

      <div class="metric-band">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Dati ordine</h3>
                <p>Base amministrativa e operativa.</p>
              </div>
            </div>
            <div class="profile-lines">
              <div class="line"><div class="muted">Cliente</div><div>${order.client}</div></div>
              <div class="line"><div class="muted">Categoria</div><div>${order.category}</div></div>
              <div class="line"><div class="muted">Reparto principale</div><div>${order.department}</div></div>
              <div class="line"><div class="muted">Origine</div><div>${order.route}</div></div>
              <div class="line"><div class="muted">Data ordine</div><div>${order.orderDate}</div></div>
              <div class="line"><div class="muted">Data stimata</div><div>${order.estimatedDelivery || "Da definire"}</div></div>
              <div class="line"><div class="muted">Consegna cliente</div><div>${order.customerWindow || "Da definire"}</div></div>
              <div class="line"><div class="muted">Collegamento magazzino</div><div>${order.warehouseLinked ? "Attivo su magazzino MMS" : "Solo materiali cliente / esterni"}</div></div>
            </div>
          </div>
        </div>

        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Stato e pagamento</h3>
                <p>Controlli rapidi da una sola vista.</p>
              </div>
            </div>
            <div class="pill-row">
              <span class="pill">Ordine: ${order.status}</span>
              <span class="pill">Pagamento: ${order.payment}</span>
              <span class="pill">Task: ${tasks.length}</span>
              <span class="pill">Allegati: ${order.files}</span>
            </div>
            <div style="height:18px"></div>
            <div class="profile-lines">
              <div class="line"><div class="muted">Acconto</div><div>${order.payment === "Non pagato" ? "Da ricevere" : "Ricevuto / in gestione"}</div></div>
              <div class="line"><div class="muted">Saldo</div><div>${order.payment === "Saldato" ? "Chiuso" : "Da verificare prima evasione"}</div></div>
              <div class="line"><div class="muted">Note ordine</div><div>${order.notes}</div></div>
              <div class="line"><div class="muted">Allegati</div><div>${order.files} file collegati al progetto</div></div>
            </div>
          </div>
        </div>
      </div>

      <div class="layout-2">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Task e lavorazioni</h3>
                <p>Da riga ordine a produzione governata.</p>
              </div>
            </div>
            <div class="task-list">
              ${
                tasks.length
                  ? tasks
                      .map(
                        (task) => `
                    <div class="task-item">
                      <div>
                        <strong>${String(task.name || "Task").replace(/\s+ordine\s+#?\d+\s*$/i, "").replace(/\s+ordine\s*$/i, "")}</strong>
                        <div class="muted">${task.team}</div>
                      </div>
                      <div>${task.hours}</div>
                      <div>${task.time}</div>
                      <div>
                        <span class="table-status ${getStatusClass(task.state)}">${task.state}</span>
                        <div style="height:8px;"></div>
                        <div class="pill-row">
                          <button class="mini-btn" data-calendar-order="${order.id}" data-calendar-employee="${task.team.split(" - ").pop()}" data-calendar-phase="${task.phase}">Apri calendario</button>
                          ${
                            task.id
                              ? `<button class="mini-btn" data-task-update="${task.id}" data-next-status="${task.state === "Completato" ? "in_corso" : "completato"}">${task.state === "Completato" ? "Riapri" : "Completa"}</button>`
                              : ""
                          }
                        </div>
                      </div>
                    </div>
                  `
                      )
                      .join("")
                  : `<div class="empty-state">Per questo ordine i task non sono ancora stati strutturati.</div>`
              }
            </div>
          </div>
        </div>

        <div style="display:grid; gap:16px;">
          <div class="surface">
            <div class="surface-inner">
              <div class="section-title">
                <div>
                  <h3>Sezione materiale</h3>
                  <p>Prodotti collegati al magazzino MMS o inseriti manualmente se del cliente.</p>
                </div>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Materiale</th>
                    <th>Origine</th>
                    <th>Magazzino</th>
                    <th>Consegna</th>
                    <th>Preordine</th>
                  </tr>
                </thead>
                <tbody>
                  ${
                    materials.length
                      ? materials
                          .map(
                            (material) => `
                        <tr>
                          <td>${material.material}</td>
                          <td>${material.source}</td>
                          <td>${material.warehouse}</td>
                          <td><span class="table-status ${getStatusClass(material.delivery)}">${material.delivery}</span></td>
                          <td>${material.preorder}</td>
                        </tr>
                      `
                          )
                          .join("")
                      : `<tr><td colspan="5"><div class="empty-state">Nessun materiale collegato a questo ordine.</div></td></tr>`
                  }
                </tbody>
              </table>
              <div style="height:16px;"></div>
              <div class="section-title">
                <div>
                  <h3>Note operative</h3>
                  <p>Blocchi, chiarimenti e informazioni cliente.</p>
                </div>
              </div>
              <div class="alert-list">
                <div class="alert-item">
                  <strong>Contesto ordine</strong>
                  <span>${order.notes}</span>
                </div>
                <div class="alert-item">
                  <strong>Uso in demo</strong>
                  <span>Questa vista serve a mostrare che il gestionale collega stato, task, file e pagamento nello stesso punto.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCalendar() {
  const employees = getCalendarEmployees();
  const phases = getCalendarPhases();
  const selectedOrderTasks = appData.orderTasks[appState.selectedOrderId] || [];
  const employeeOptions = appData.accounts
    .filter((account) => account.role === "Amministratore" || account.role === "Visualizzatore")
    .map((account) => ({
      id: account.id,
      label: account.name,
    }));
  return `
    <section class="view ${appState.currentView === "calendar" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Calendario reparto - Sartoria interna</h2>
          <p>Una pianificazione visibile, assegnabile e ricalcolabile. Qui si percepisce il salto vero rispetto al foglio manuale.</p>
        </div>
        <div class="screen-actions">
          <div class="ghost-pill">Vista: settimana</div>
          <button class="action-pill" data-action="save-assignment">${appState.busy ? "Salvataggio..." : "Salva assegnazione"}</button>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <div class="filter-row" style="grid-template-columns: 1.2fr 1fr 1fr 1fr 1fr 1fr;">
            <div class="filter-chip">Ordine collegato: #${appState.selectedOrderId}</div>
            <select class="filter-chip" data-calendar-filter="employee">
              ${employees
                .map(
                  (employee) => `<option value="${employee}" ${appState.calendarFilters.employee === employee ? "selected" : ""}>${
                    employee === "all" ? "Tutti i dipendenti" : employee
                  }</option>`
                )
                .join("")}
            </select>
            <select class="filter-chip" data-calendar-filter="phase">
              ${phases
                .map(
                  (phase) => `<option value="${phase}" ${appState.calendarFilters.phase === phase ? "selected" : ""}>${
                    phase === "all" ? "Tutte le lavorazioni" : phase
                  }</option>`
                )
                .join("")}
            </select>
            <div class="filter-chip">Reparto: Sartoria</div>
            <div class="filter-chip">Moduli: cartamodello</div>
            <div class="filter-chip">Taglio e confezione</div>
          </div>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <div class="section-title">
            <div>
              <h3>Assegnazione dipendenti</h3>
              <p>Assegna un task dell'ordine selezionato a una persona e a un giorno di calendario.</p>
            </div>
          </div>
          <div class="form-grid">
            <div class="field">
              <label>Task ordine #${appState.selectedOrderId}</label>
              <select class="filter-chip" data-assignment-field="taskId">
                <option value="">Seleziona task</option>
                ${selectedOrderTasks
                  .map(
                    (task) => `<option value="${task.id}" ${String(appState.assignmentDraft.taskId) === String(task.id) ? "selected" : ""}>${task.name}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label>Dipendente</label>
              <select class="filter-chip" data-assignment-field="assignedUserId">
                <option value="">Seleziona dipendente</option>
                ${employeeOptions
                  .map(
                    (employee) => `<option value="${employee.id}" ${String(appState.assignmentDraft.assignedUserId) === String(employee.id) ? "selected" : ""}>${employee.label}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label>Data pianificata</label>
              <input class="field-value" data-assignment-field="plannedDate" value="${appState.assignmentDraft.plannedDate}" placeholder="es. 10 giugno 2026" />
            </div>
            <div class="field">
              <label>Giorno calendario</label>
              <select class="filter-chip" data-assignment-field="calendarDay">
                ${["Lunedi'", "Martedi'", "Mercoledi'", "Giovedi'", "Venerdi'"]
                  .map(
                    (day) => `<option value="${day}" ${appState.assignmentDraft.calendarDay === day ? "selected" : ""}>${day}</option>`
                  )
                  .join("")}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div class="layout-2">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Pianificazione della settimana</h3>
                <p>Con persone, task e blocchi sempre visibili.</p>
              </div>
            </div>
            <div class="calendar-board">
              ${appData.calendar
                .map(
                  (day) => {
                    const slots = filterCalendarSlots(day.slots);
                    return `
                <div class="calendar-col">
                  <h4>${day.day}</h4>
                  <p>${day.date}</p>
                  ${
                    slots.length
                      ? slots
                    .map(
                      (slot) => `
                    <div class="slot" data-detail="${slot.orderId}">
                      <strong>#${slot.orderId} - ${slot.title}</strong>
                      <span>${slot.owner} · ${slot.time}</span>
                      <span>${slot.phase}</span>
                    </div>
                  `
                    )
                    .join("")
                      : `<div class="empty-state">Nessun task con i filtri attuali.</div>`
                  }
                </div>
              `;
                  }
                )
                .join("")}
            </div>
          </div>
        </div>

        <div style="display:grid; gap:16px;">
          <div class="surface">
            <div class="surface-inner">
              <div class="section-title">
                <div>
                  <h3>Capacita' reparto</h3>
                  <p>Chi lavora, quanto e dove si satura.</p>
                </div>
              </div>
              <div class="dept-strip">
                <div class="dept-row">
                  <div class="dept-name"><strong>Eleonora</strong><span>cartamodelli + taglio</span></div>
                  <div><div class="mini-progress"><div style="width:78%"></div></div></div>
                  <div class="mini-meta">31h assegnate</div>
                  <button class="mini-btn">Dettaglio</button>
                </div>
                <div class="dept-row">
                  <div class="dept-name"><strong>Olga</strong><span>confezione</span></div>
                  <div><div class="mini-progress"><div style="width:86%"></div></div></div>
                  <div class="mini-meta">34h assegnate</div>
                  <button class="mini-btn">Dettaglio</button>
                </div>
                <div class="dept-row">
                  <div class="dept-name"><strong>Roberta</strong><span>taglio part-time</span></div>
                  <div><div class="mini-progress"><div style="width:54%"></div></div></div>
                  <div class="mini-meta">15h su 3 giorni</div>
                  <button class="mini-btn">Dettaglio</button>
                </div>
              </div>
            </div>
          </div>

          <div class="surface">
            <div class="surface-inner">
              <div class="section-title">
                <div>
                  <h3>Attenzioni calendario</h3>
                  <p>Per ripianificare senza perdere contesto.</p>
                </div>
              </div>
              <div class="alert-list">
                <div class="alert-item">
                  <strong>1 assenza da confermare per venerdi'</strong>
                  <span>Il sistema dovra' ricalcolare i task impattati con un solo click.</span>
                </div>
                <div class="alert-item">
                  <strong>2 task in attesa materiale</strong>
                  <span>Segnale utile prima che il reparto perda tempo su lavorazioni bloccate.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderClient() {
  const client = getClientForSelectedOrder();
  ensureClientDraft();
  const orders = appData.orders.filter((order) => client.orders.includes(order.id));
  return `
    <section class="view ${appState.currentView === "client" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Scheda cliente - ${client.name}</h2>
          <p>Un profilo cliente che conserva storico, condizioni e dettagli operativi che oggi rischiano di vivere in note sparse o nella memoria della squadra.</p>
        </div>
        <div class="screen-actions">
          <div class="client-badge">${client.trust}</div>
          <button class="action-pill" data-action="save-client">${appState.busy ? "Salvataggio..." : "Salva cliente"}</button>
        </div>
      </div>

      <div class="client-hero">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Profilo operativo</h3>
                <p>Dati fissi e regole utili alla squadra.</p>
              </div>
            </div>
            <div class="profile-lines">
              <div class="line"><div class="muted">Brand</div><div>${client.name}</div></div>
              <div class="line"><div class="muted">Contatto</div><div><input class="field-value" data-client-field="email" value="${appState.clientDraft.email}" /></div></div>
              <div class="line"><div class="muted">Telefono</div><div><input class="field-value" data-client-field="phone" value="${appState.clientDraft.phone}" /></div></div>
              <div class="line"><div class="muted">Pagamento</div><div><input class="field-value" data-client-field="paymentRule" value="${appState.clientDraft.paymentRule}" /></div></div>
              <div class="line"><div class="muted">Tipologia lavori</div><div>${client.workType}</div></div>
              <div class="line"><div class="muted">Note cliente</div><div><textarea class="field-value" data-client-field="note" style="min-height:86px; align-items:flex-start; padding-top:12px;">${appState.clientDraft.note}</textarea></div></div>
              <div class="line"><div class="muted">Portale cliente</div><div><select class="filter-chip" data-client-field="visibilityEnabled"><option value="true" ${appState.clientDraft.visibilityEnabled ? "selected" : ""}>Attivo</option><option value="false" ${!appState.clientDraft.visibilityEnabled ? "selected" : ""}>Disattivo</option></select></div></div>
            </div>
          </div>
        </div>

        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Storico sintetico</h3>
                <p>Come lavoriamo con questo cliente.</p>
              </div>
            </div>
            <div class="grid-2">
              <div class="kpi" style="padding:16px;">
                <small>Ordini totali</small>
                <strong>${client.orders.length}</strong>
                <span>${Math.max(client.orders.length - 1, 1)} negli ultimi 90 giorni</span>
              </div>
              <div class="kpi" style="padding:16px;">
                <small>Ordini evasi</small>
                <strong>${orders.filter((order) => order.status.toLowerCase().includes("evaso") || order.payment === "Saldato").length}</strong>
                <span>${orders.filter((order) => !order.status.toLowerCase().includes("evaso") && order.payment !== "Saldato").length} in lavorazione</span>
              </div>
            </div>
            <div style="height:16px;"></div>
            <div class="pill-row">
              ${client.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="layout-2">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Storico ordini cliente</h3>
                <p>Con stato, consegna e pagamento sempre leggibili.</p>
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Ordine</th>
                  <th>Categoria</th>
                  <th>Stato</th>
                  <th>Consegna</th>
                  <th>Pagamento</th>
                </tr>
              </thead>
              <tbody>
                ${orders
                  .map(
                    (order) => `
                  <tr data-order="${order.id}" class="clickable-row">
                    <td>${order.sourceQuoteNumber || order.source_quote_number || `#${order.id}`}</td>
                    <td>${order.category}</td>
                    <td><span class="table-status ${getStatusClass(order.status)}">${order.status}</span></td>
                    <td>${order.eta}</td>
                    <td>${order.payment}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Memo squadra</h3>
                <p>Informazioni che non devono piu' vivere solo nella testa.</p>
              </div>
            </div>
            <div class="alert-list">
              <div class="alert-item">
                <strong>Conferme visive richieste</strong>
                <span>Inviare foto del campione o del capo quasi finito prima della consegna.</span>
              </div>
              <div class="alert-item">
                <strong>Preferenza consegne</strong>
                <span>Predilige finestre di consegna comunicate in anticipo di 48 ore.</span>
              </div>
              <div class="alert-item">
                <strong>Materiali delicati</strong>
                <span>Tenere separate note su tessuti e lavaggi speciali nella scheda ordine.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <div class="section-title">
            <div>
              <h3>Vista lavorazione cliente</h3>
              <p>Questa area mostra cosa il cliente puo' seguire sul proprio ordine.</p>
            </div>
          </div>
          <div class="alert-list">
            ${orders
              .map(
                (order) => `
              <div class="alert-item">
                <strong>Ordine #${order.id}</strong>
                <span>${order.clientVisibility}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="footnote">Vista cliente collegata agli stessi ordini gia' presenti nel sistema, senza doppie anagrafiche o note sparse.</div>
    </section>
  `;
}

function renderPayments() {
  return `
    <section class="view ${appState.currentView === "payments" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Pagamenti e chiusure</h2>
          <p>Una regia unica per acconti, saldi e scadenze 30/60/90, con blocchi chiari sugli ordini che non possono essere chiusi.</p>
        </div>
        <div class="screen-actions">
          <div class="ghost-pill">${appData.metrics.openPayments} posizioni aperte</div>
          <button class="action-pill" data-action="register-payment">${appState.busy ? "Salvataggio..." : "Registra incasso"}</button>
        </div>
      </div>

      <div class="metric-boxes">
        <div class="metric-box surface"><small>Acconti aperti</small><strong>18</strong><span>Ordini in produzione con saldo non chiuso.</span></div>
        <div class="metric-box surface"><small>Scadenze 30/60/90</small><strong>9</strong><span>Clienti affidabili con pagamento differito.</span></div>
        <div class="metric-box surface"><small>Valore da incassare</small><strong>${appData.metrics.paymentValue}</strong><span>Somma di acconti residui e saldi aperti.</span></div>
        <div class="metric-box surface"><small>Ordini bloccati</small><strong>4</strong><span>Produzione finita ma evasione non ancora autorizzata.</span></div>
      </div>

      <div class="layout-2">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Ledger operativo</h3>
                <p>Il cliente smette di rincorrere stati sparsi tra fogli e note.</p>
              </div>
            </div>
            <div class="ledger-list">
              ${appData.payments
                .map(
                  (item) => `
                <div class="ledger-row">
                  <div>
                    <strong>#${item.orderId} - ${item.client}</strong>
                    <div class="muted">${appData.orders.find((order) => order.id === item.orderId)?.summary || ""}</div>
                  </div>
                  <div>${item.mode}<br /><span class="muted">${item.detail}</span></div>
                  <div>Scadenza: ${item.due}</div>
                  <div><span class="table-status ${getStatusClass(item.state)}">${item.state}</span></div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>

        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Regole applicate</h3>
                <p>Qui l'app spiega la logica, non solo la grafica.</p>
              </div>
            </div>
            <div class="alert-list">
              <div class="alert-item">
                <strong>Ordine evaso solo se pagamento coerente</strong>
                <span>Il flusso controlla la regola cliente prima di consentire la chiusura.</span>
              </div>
              <div class="alert-item">
                <strong>Clienti premium con condizioni dedicate</strong>
                <span>30/60/90 giorni diventano una regola configurata nella scheda cliente.</span>
              </div>
              <div class="alert-item">
                <strong>Solleciti e alert automatici</strong>
                <span>La base front-end e' pronta per collegarsi a future notifiche automatiche.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderInventory() {
  const query = appState.inventorySearch.trim().toLowerCase();
  const items = appData.inventory.filter((item) =>
    !query ? true : `${item.sku} ${item.product} ${item.category} ${item.status}`.toLowerCase().includes(query)
  );

  return `
    <section class="view ${appState.currentView === "inventory" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Magazzino e preordini</h2>
          <p>Una vista unica per disponibilita', materiale MMS, materiali cliente e preordini collegati agli ordini.</p>
        </div>
        <div class="screen-actions">
          <button class="action-pill">+ Preordine magazzino</button>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <div class="filter-row" style="grid-template-columns: 1.8fr 1fr 1fr 1fr 1fr 1fr;">
            <input class="filter-chip" id="inventory-search" value="${appState.inventorySearch}" placeholder="Ricerca materiale o SKU" />
            <div class="filter-chip">Disponibilita': tutte</div>
            <div class="filter-chip">Origine: MMS / cliente</div>
            <div class="filter-chip">Categoria: tutte</div>
            <div class="filter-chip">Ordini collegati</div>
            <div class="filter-chip">Preordini aperti</div>
          </div>
        </div>
      </div>

      <div class="layout-2">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Disponibilita' materiali</h3>
                <p>Materiali MMS e materiali cliente nello stesso pannello.</p>
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Prodotto</th>
                  <th>Categoria</th>
                  <th>Disponibile</th>
                  <th>Impegnato</th>
                  <th>Stato</th>
                  <th>Preordine</th>
                </tr>
              </thead>
              <tbody>
                ${
                  items.length
                    ? items
                        .map(
                          (item) => `
                      <tr>
                        <td>${item.sku}</td>
                        <td>${item.product}</td>
                        <td>${item.category}</td>
                        <td>${item.available}</td>
                        <td>${item.reserved}</td>
                        <td><span class="table-status ${getStatusClass(item.status)}">${item.status}</span></td>
                        <td>${item.reorder}</td>
                      </tr>
                    `
                        )
                        .join("")
                    : `<tr><td colspan="7"><div class="empty-state">Nessun materiale trovato con questa ricerca.</div></td></tr>`
                }
              </tbody>
            </table>
          </div>
        </div>

        <div style="display:grid; gap:16px;">
          <div class="surface">
            <div class="surface-inner">
              <div class="section-title">
                <div>
                  <h3>Regola materiali ordine</h3>
                  <p>Come si comporta il sistema nella sezione materiale.</p>
                </div>
              </div>
              <div class="alert-list">
                <div class="alert-item">
                  <strong>Materiale MMS</strong>
                  <span>Se il materiale e' interno, si collega al magazzino e aggiorna disponibilita' e impegni.</span>
                </div>
                <div class="alert-item">
                  <strong>Materiale cliente</strong>
                  <span>Se il materiale viene dal cliente, si inserisce manualmente e si traccia come consegnato o non consegnato.</span>
                </div>
                <div class="alert-item">
                  <strong>Preordine</strong>
                  <span>Con il tasto + si cerca il materiale e si apre il preordine di magazzino collegato all'ordine.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAccounts() {
  const viewers = appData.accounts.filter((account) => account.role === "Visualizzatore");
  const admins = appData.accounts.filter((account) => account.role === "Amministratore");

  return `
    <section class="view ${appState.currentView === "accounts" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Account di lavoro e permessi</h2>
          <p>Creazione account, skill operative e separazione tra utenti che vedono e utenti che modificano.</p>
        </div>
        <div class="screen-actions">
          <div class="ghost-pill">${viewers.length} visualizzatori / ${admins.length} amministratori</div>
          <button class="action-pill" data-action="save-account">${appState.busy ? "Salvataggio..." : "Crea account"}</button>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <div class="section-title">
            <div>
              <h3>Creazione account</h3>
              <p>Utente, ruolo e skill operative che useremo poi anche nelle assegnazioni del calendario.</p>
            </div>
          </div>
          <div class="form-grid">
            <div class="field">
              <label>Nome</label>
              <input class="field-value" data-account-field="first_name" value="${appState.accountDraft.first_name}" />
            </div>
            <div class="field">
              <label>Cognome</label>
              <input class="field-value" data-account-field="last_name" value="${appState.accountDraft.last_name}" />
            </div>
            <div class="field">
              <label>Telefono</label>
              <input class="field-value" data-account-field="phone" value="${appState.accountDraft.phone}" />
            </div>
            <div class="field">
              <label>Email</label>
              <input class="field-value" data-account-field="email" value="${appState.accountDraft.email}" />
            </div>
            <div class="field">
              <label>Ruolo</label>
              <select class="filter-chip" data-account-field="role">
                <option value="viewer" ${appState.accountDraft.role === "viewer" ? "selected" : ""}>Visualizzatore</option>
                <option value="admin" ${appState.accountDraft.role === "admin" ? "selected" : ""}>Amministratore</option>
              </select>
            </div>
            <div class="field span-2">
              <label>Skill</label>
              <input class="field-value" data-account-field="skills" value="${appState.accountDraft.skills}" placeholder="cartamodello, taglio, confezione" />
            </div>
          </div>
        </div>
      </div>

      <div class="metric-boxes">
        <div class="metric-box surface"><small>Visualizzatori</small><strong>${viewers.length}</strong><span>Utenti con sola lettura o vista lavorazione cliente.</span></div>
        <div class="metric-box surface"><small>Amministratori</small><strong>${admins.length}</strong><span>Utenti che possono fare modifiche operative.</span></div>
        <div class="metric-box surface"><small>Skill mappate</small><strong>8</strong><span>Cartamodello, taglio, confezione, planning, magazzino, pagamenti.</span></div>
        <div class="metric-box surface"><small>Portale cliente</small><strong>1</strong><span>Account dedicato alla vista lavorazione.</span></div>
      </div>

      <div class="layout-2">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Anagrafica account</h3>
                <p>Utente, telefono, mail e skill di lavorazione.</p>
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Ruolo</th>
                  <th>Nome cognome</th>
                  <th>Telefono</th>
                  <th>Mail</th>
                  <th>Skill</th>
                </tr>
              </thead>
              <tbody>
                ${appData.accounts
                  .map(
                    (account) => `
                  <tr>
                    <td><span class="table-status ${account.role === "Amministratore" ? "progress" : "done"}">${account.role}</span></td>
                    <td>${account.name}</td>
                    <td>${account.phone}</td>
                    <td>${account.email}</td>
                    <td>${account.skills}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div style="display:grid; gap:16px;">
          <div class="surface">
            <div class="surface-inner">
              <div class="section-title">
                <div>
                  <h3>Regole di accesso</h3>
                  <p>La demo rende chiaro chi puo' fare cosa.</p>
                </div>
              </div>
              <div class="alert-list">
                <div class="alert-item">
                  <strong>6 account visualizzatore</strong>
                  <span>Vedono dashboard, scheda ordine, cliente e lavorazione senza modificare dati sensibili.</span>
                </div>
                <div class="alert-item">
                  <strong>4 account amministratori</strong>
                  <span>Possono modificare ordini, pagamenti, planning, magazzino e configurazioni operative.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderNewOrder() {
  const draft = appState.draftOrder;
  const materialsRows = appState.draftMaterials
    .map(
      (material, index) => `
        <tr>
          <td><input class="field-value" data-material-index="${index}" data-material-field="product_name" value="${material.product_name}" /></td>
          <td>
            <select class="filter-chip" data-material-index="${index}" data-material-field="source_type">
              <option value="mms" ${material.source_type === "mms" ? "selected" : ""}>MMS</option>
              <option value="cliente" ${material.source_type === "cliente" ? "selected" : ""}>Cliente</option>
            </select>
          </td>
          <td><input class="field-value" data-material-index="${index}" data-material-field="warehouse_status_note" value="${material.warehouse_status_note}" /></td>
          <td>
            <select class="filter-chip" data-material-index="${index}" data-material-field="delivery_status">
              <option value="consegnato" ${material.delivery_status === "consegnato" ? "selected" : ""}>Consegnato</option>
              <option value="non_consegnato" ${material.delivery_status === "non_consegnato" ? "selected" : ""}>Non consegnato</option>
            </select>
          </td>
          <td><input class="field-value" data-material-index="${index}" data-material-field="preorder_note" value="${material.preorder_note}" /></td>
          <td><button class="mini-btn" data-remove-material="${index}">Rimuovi</button></td>
        </tr>
      `
    )
    .join("");
  return `
    <section class="view ${appState.currentView === "new-order" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Nuovo ordine da preventivo</h2>
          <p>La schermata che racconta il passaggio chiave: da preventivo confermato a ordine strutturato, classificato e pronto per il planning.</p>
        </div>
        <div class="screen-actions">
          <div class="ghost-pill">Wizard semplificato</div>
          <button class="action-pill">Crea task</button>
        </div>
      </div>

      <div class="surface">
        <div class="surface-inner">
          <div class="steps">
            <div class="step"><small>Step 1</small><strong>Conferma preventivo</strong><span>Cliente, acconto, priorita' e data ordine.</span></div>
            <div class="step"><small>Step 2</small><strong>Classifica righe</strong><span>Interno, esterno, commercio e materiali.</span></div>
            <div class="step"><small>Step 3</small><strong>Genera task</strong><span>Lavorazioni, durate e dipendenze operative.</span></div>
            <div class="step"><small>Step 4</small><strong>Invia a planning</strong><span>Calendario reparto e data evasione stimata.</span></div>
          </div>
        </div>
      </div>

      <div class="layout-2">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Dati essenziali ordine</h3>
                <p>Solo i campi che servono per attivare davvero il lavoro.</p>
              </div>
            </div>
            <div class="form-grid">
              <div class="field">
                <label>Cliente / brand</label>
                <input class="field-value" data-draft="client" value="${draft.client}" />
              </div>
              <div class="field">
                <label>Numero ordine</label>
                <div class="field-value">Automatico</div>
              </div>
              <div class="field">
                <label>Categoria</label>
                <input class="field-value" data-draft="category" value="${draft.category}" />
              </div>
              <div class="field">
                <label>Priorita'</label>
                <input class="field-value" data-draft="priority" value="${draft.priority}" />
              </div>
              <div class="field">
                <label>Acconto</label>
                <input class="field-value" data-draft="deposit" value="${draft.deposit}" />
              </div>
              <div class="field">
                <label>Origine reparto</label>
                <input class="field-value" data-draft="department" value="${draft.department}" />
              </div>
              <div class="field">
                <label>Data ordine</label>
                <input class="field-value" data-draft="orderDate" value="${draft.orderDate}" />
              </div>
              <div class="field">
                <label>Data consegna stimata</label>
                <input class="field-value" data-draft="estimatedDelivery" value="${draft.estimatedDelivery}" />
              </div>
              <div class="field span-2">
                <label>Collegamento magazzino</label>
                <input class="field-value" data-draft="warehouseLink" value="${draft.warehouseLink}" />
              </div>
              <div class="field span-2">
                <label>Nota di avvio</label>
                <textarea class="field-value" data-draft="note" style="min-height:86px; align-items:flex-start; padding-top:12px;">${draft.note}</textarea>
              </div>
            </div>
            <div style="height:18px;"></div>
            <div class="section-title">
              <div>
                <h3>Sezione materiale</h3>
                <p>Inserisci prodotto, collega il magazzino MMS o registra il materiale cliente.</p>
              </div>
              <button class="action-pill" data-open="inventory">+ Preordine magazzino</button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Prodotto</th>
                  <th>Origine</th>
                  <th>Magazzino</th>
                  <th>Stato consegna</th>
                  <th>Preordine</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${materialsRows}
              </tbody>
            </table>
            <div style="height:16px;"></div>
            <div class="pill-row">
              <button class="mini-btn" data-action="add-material">Aggiungi materiale</button>
              <button class="action-pill" data-action="save-order">${appState.busy ? "Salvataggio..." : "Salva ordine"}</button>
            </div>
          </div>
        </div>

        <div style="display:grid; gap:16px;">
          <div class="surface">
            <div class="surface-inner">
              <div class="section-title">
                <div>
                  <h3>Task generati</h3>
                  <p>La parte che nel foglio oggi non e' strutturata.</p>
                </div>
              </div>
              <div class="task-list">
                <div class="task-item"><div><strong>Cartamodello</strong><div class="muted">Sartoria interna</div></div><div>3 h</div><div>Skill CAD</div><div><span class="table-status progress">Pronto</span></div></div>
                <div class="task-item"><div><strong>Taglio</strong><div class="muted">Sartoria interna</div></div><div>2 h</div><div>Taglio</div><div><span class="table-status progress">Pronto</span></div></div>
                <div class="task-item"><div><strong>Confezione</strong><div class="muted">Sartoria interna</div></div><div>8 h</div><div>Confezione</div><div><span class="table-status progress">Pronto</span></div></div>
                <div class="task-item"><div><strong>Verifica etichetta</strong><div class="muted">Commercio</div></div><div>0,5 h</div><div>Controllo finale</div><div><span class="table-status hold">Da confermare</span></div></div>
              </div>
            </div>
          </div>

          <div class="surface">
            <div class="surface-inner">
              <div class="section-title">
                <div>
                  <h3>Valore mostrato in demo</h3>
                  <p>Qui si capisce il passaggio da foglio a sistema.</p>
                </div>
              </div>
              <div class="alert-list">
                <div class="alert-item">
                  <strong>Niente ricopiature tra fogli</strong>
                  <span>Un ordine nasce una volta sola e genera automaticamente la struttura operativa.</span>
                </div>
                <div class="alert-item">
                  <strong>Ogni reparto vede solo il suo</strong>
                  <span>La stessa base dati alimenta viste diverse senza duplicazione manuale.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAI() {
  return `
    <section class="view ${appState.currentView === "ai-assistant" ? "active" : ""}">
      <div class="screen-header">
        <div>
          <h2>Assistente AI operativo</h2>
          <p>Un supporto concreto per classificare righe, riassumere input cliente e proporre task o reparto corretto, sempre con approvazione umana.</p>
        </div>
        <div class="screen-actions">
          <div class="ghost-pill">Supervisione umana obbligatoria</div>
          <button class="action-pill">Applica suggerimenti</button>
        </div>
      </div>

      <div class="layout-2">
        <div class="surface">
          <div class="surface-inner">
            <div class="section-title">
              <div>
                <h3>Conversazione guidata</h3>
                <p>Come l'AI aiuta senza decidere da sola.</p>
              </div>
            </div>
            <div class="assistant-list">
              ${appData.aiFeed
                .map(
                  (item) => `
                <div class="assistant-msg ${item.type}">
                  <strong>${item.title}</strong>
                  <span>${item.body}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>

        <div style="display:grid; gap:16px;">
          <div class="surface">
            <div class="surface-inner">
              <div class="section-title">
                <div>
                  <h3>Cosa approva l'operatore</h3>
                  <p>La parte che rassicura il cliente.</p>
                </div>
              </div>
              <div class="pill-row">
                <span class="pill">Reparto suggerito</span>
                <span class="pill">Task e durate</span>
                <span class="pill">Finestra consegna</span>
                <span class="pill">Sintesi note cliente</span>
              </div>
              <div style="height:16px"></div>
              <div class="alert-list">
                <div class="alert-item">
                  <strong>Mai autonomia completa nelle prime release</strong>
                  <span>La base dell'app mostra AI assistiva, non sostitutiva, in linea con il documento tecnico.</span>
                </div>
              </div>
            </div>
          </div>

          <div class="surface">
            <div class="surface-inner">
              <div class="section-title">
                <div>
                  <h3>Audit delle decisioni</h3>
                  <p>Ogni suggerimento resta tracciabile.</p>
                </div>
              </div>
              <div class="feed-list">
                <div class="feed-row"><div><strong>09:02</strong><div class="muted">Righe classificate</div></div><div>Preventivo #284</div><div>Confidenza 87%</div><div><span class="table-status done">Confermato</span></div></div>
                <div class="feed-row"><div><strong>09:05</strong><div class="muted">Task proposti</div></div><div>4 task creati</div><div>Durate iniziali</div><div><span class="table-status progress">Da validare</span></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderLayout() {
  const navItems = [
    { id: "dashboard", label: "Dashboard", caption: "Controllo giornaliero e criticita'" },
    { id: "orders", label: "Ordini", caption: "Archivio unificato e azioni rapide" },
    { id: "order-detail", label: "Scheda ordine", caption: "Task, allegati e stato operativo" },
    { id: "calendar", label: "Calendario", caption: "Pianificazione reparto e carichi" },
    { id: "client", label: "Scheda cliente", caption: "Storico, regole e contesto cliente" },
    { id: "inventory", label: "Magazzino", caption: "Disponibilita' e preordini" },
    { id: "payments", label: "Pagamenti", caption: "Acconti, saldi e scadenze" },
    { id: "accounts", label: "Account", caption: "Utenti, skill e permessi" },
    { id: "new-order", label: "Nuovo ordine", caption: "Da preventivo a task e planning" },
    { id: "ai-assistant", label: "Assistente AI", caption: "Suggerimenti e sintesi controllata" },
  ];

  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <img class="brand-logo" src="./assets/logo-mms-studio.png" alt="MMS Studio" />
          <small>Frontend reale - base app</small>
          <h1>MMS Studio<br />Operations Hub</h1>
          <p>Una base concreta per portare il prototipo dentro un'app navigabile e pronta da estendere.</p>
        </div>
        <nav class="nav">
          ${navItems.map(renderNavButton).join("")}
        </nav>
        <div class="sidebar-footer">
          <h3>Stato sviluppo</h3>
          <p>Base desktop funzionante con navigazione reale, dati simulati coerenti e schermate collegate tra loro.</p>
        </div>
      </aside>

      <main class="main">
        <div class="topbar">
          <label class="search">
            <span>Ricerca</span>
            <input id="global-search" type="text" value="${appState.search}" placeholder="Ordine 284, cliente, reparto, pagamento..." />
          </label>
          <div class="ghost-pill">Profilo: Direzione operativa</div>
          <button class="action-pill" data-open="new-order">Nuovo ordine</button>
        </div>

        <div class="workspace">
          ${appState.flashMessage ? `<div class="surface"><div class="surface-inner"><strong>${appState.flashMessage}</strong></div></div>` : ""}
          ${renderDashboard()}
          ${renderOrders()}
          ${renderOrderDetail()}
          ${renderCalendar()}
          ${renderClient()}
          ${renderInventory()}
          ${renderPayments()}
          ${renderAccounts()}
          ${renderNewOrder()}
          ${renderAI()}
        </div>
      </main>
    </div>
  `;
}

function attachEvents() {
  document.querySelectorAll("[data-nav]").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.nav));
  });

  document.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.open));
  });

  document.querySelectorAll("[data-detail]").forEach((button) => {
    button.addEventListener("click", () => navigate("order-detail", Number(button.dataset.detail)));
  });

  document.querySelectorAll("[data-calendar-order]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedOrderId = Number(button.dataset.calendarOrder);
      appState.calendarFilters.employee = button.dataset.calendarEmployee || "all";
      appState.calendarFilters.phase = button.dataset.calendarPhase || "all";
      navigate("calendar");
    });
  });

  document.querySelectorAll(".clickable-row[data-order], .alert-item[data-order], .slot[data-detail]").forEach((node) => {
    node.style.cursor = "pointer";
    node.addEventListener("click", () => {
      const orderId = Number(node.dataset.order || node.dataset.detail);
      navigate("order-detail", orderId);
    });
  });

  const search = document.getElementById("global-search");
  if (search) {
    search.addEventListener("input", (event) => {
      appState.search = event.target.value;
      if (appState.currentView !== "orders") {
        appState.currentView = "orders";
      }
      renderApp();
    });
  }

  document.querySelectorAll("[data-filter]").forEach((select) => {
    select.addEventListener("change", (event) => {
      appState.filters[event.target.dataset.filter] = event.target.value;
      renderApp();
    });
  });

  document.querySelectorAll("[data-calendar-filter]").forEach((select) => {
    select.addEventListener("change", (event) => {
      appState.calendarFilters[event.target.dataset.calendarFilter] = event.target.value;
      renderApp();
    });
  });

  document.querySelectorAll("[data-draft]").forEach((input) => {
    input.addEventListener("input", (event) => {
      appState.draftOrder[event.target.dataset.draft] = event.target.value;
    });
  });

  document.querySelectorAll("[data-material-index]").forEach((input) => {
    const handler = (event) => {
      const index = Number(event.target.dataset.materialIndex);
      const field = event.target.dataset.materialField;
      appState.draftMaterials[index][field] = event.target.value;
    };
    input.addEventListener("input", handler);
    input.addEventListener("change", handler);
  });

  document.querySelectorAll("[data-remove-material]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.draftMaterials.splice(Number(button.dataset.removeMaterial), 1);
      renderApp();
    });
  });

  document.querySelectorAll("[data-client-field]").forEach((input) => {
    const handler = (event) => {
      const field = event.target.dataset.clientField;
      appState.clientDraft[field] = field === "visibilityEnabled" ? event.target.value === "true" : event.target.value;
    };
    input.addEventListener("input", handler);
    input.addEventListener("change", handler);
  });

  document.querySelectorAll("[data-account-field]").forEach((input) => {
    const handler = (event) => {
      appState.accountDraft[event.target.dataset.accountField] = event.target.value;
    };
    input.addEventListener("input", handler);
    input.addEventListener("change", handler);
  });

  document.querySelectorAll("[data-assignment-field]").forEach((input) => {
    const handler = (event) => {
      appState.assignmentDraft[event.target.dataset.assignmentField] = event.target.value;
    };
    input.addEventListener("input", handler);
    input.addEventListener("change", handler);
  });

  document.querySelectorAll("[data-action='save-order']").forEach((button) => {
    button.addEventListener("click", () => {
      if (!appState.busy) {
        saveDraftOrder();
      }
    });
  });

  document.querySelectorAll("[data-action='add-material']").forEach((button) => {
    button.addEventListener("click", () => {
      appState.draftMaterials.push({
        product_name: "",
        source_type: "mms",
        delivery_status: "non_consegnato",
        warehouse_status_note: "",
        preorder_note: "",
      });
      renderApp();
    });
  });

  document.querySelectorAll("[data-task-update]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!appState.busy) {
        updateTaskFromUi(Number(button.dataset.taskUpdate), button.dataset.nextStatus);
      }
    });
  });

  document.querySelectorAll("[data-action='refresh-order']").forEach((button) => {
    button.addEventListener("click", async () => {
      if (appState.busy) return;
      setBusy(true);
      try {
        await refreshBootstrap();
        setFlashMessage("Dati ordine aggiornati");
      } catch (error) {
        setFlashMessage("Errore durante l'aggiornamento");
      } finally {
        appState.busy = false;
        renderApp();
      }
    });
  });

  document.querySelectorAll("[data-action='save-client']").forEach((button) => {
    button.addEventListener("click", () => {
      if (!appState.busy) {
        saveClientDraft();
      }
    });
  });

  document.querySelectorAll("[data-action='register-payment']").forEach((button) => {
    button.addEventListener("click", () => {
      if (!appState.busy) {
        registerPaymentForSelectedOrder();
      }
    });
  });

  document.querySelectorAll("[data-action='save-account']").forEach((button) => {
    button.addEventListener("click", () => {
      if (!appState.busy) {
        saveAccountDraft();
      }
    });
  });

  document.querySelectorAll("[data-action='save-assignment']").forEach((button) => {
    button.addEventListener("click", () => {
      if (!appState.busy) {
        saveTaskAssignment();
      }
    });
  });

  const inventorySearch = document.getElementById("inventory-search");
  if (inventorySearch) {
    inventorySearch.addEventListener("input", (event) => {
      appState.inventorySearch = event.target.value;
      renderApp();
    });
  }
}

function renderApp() {
  const root = document.getElementById("app");
  root.innerHTML = renderLayout();
  attachEvents();
}

async function initApp() {
  let startupError = null;
  try {
    await refreshBootstrap();
  } catch (error) {
    startupError = error;
    console.warn("Bootstrap API not available, using local fallback data.");
  } finally {
    renderApp();
  }
  return { error: startupError };
}

window.mmsInitialAppLoad = initApp();
