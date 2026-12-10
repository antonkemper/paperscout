/* =========================================================
   PaperScout v4 – Thesis-Begleiter
   Begleitet durch die ganze Abschlussarbeit: persönlicher Plan vom Thema bis zur Abgabe,
   vier Phasen mit Aufgaben, Werkzeugen und Checklisten. Die Literaturrecherche aus v3
   ist eines der Werkzeuge. Alles bleibt in diesem Browser gespeichert ('ps5_thesis').
   ========================================================= */

/* ---------- Texte der Oberfläche ---------- */
Object.assign(STR.de, {
  doc_title:'PaperScout – Thesis-Begleiter', menu:'Menü', side_thesis:'Meine Thesis', side_archive:'Recherchen', projects_n:'{n} Recherchen',
  new_project:'+ Neue Recherche', proto_note:'Prototyp · Alles bleibt in diesem Browser gespeichert',
  arch_empty:'Noch keine Recherchen. Sie werden hier gespeichert.', arch_deleted:'Recherche gelöscht', arch_renamed:'Recherche umbenannt', arch_name_ph:'Name der Recherche',
  watch_note:'Die Liste gehört zu dieser Recherche. Alle gespeicherten Quellen findest du gesammelt im Literaturverzeichnis deiner Thesis.',
  nv_home:'Übersicht', nv_lit:'Literaturverzeichnis', nv_setup:'Thesis einrichten',
  su_kick:'Thesis-Begleiter', su_h:'Wir begleiten dich durch deine Abschlussarbeit', su_p:'Sag kurz, was du schreibst und bis wann. Daraus entsteht dein persönlicher Plan, vom Thema bis zur Abgabe.',
  su_h_edit:'Plan bearbeiten', su_p_edit:'Wenn du die Daten änderst, verschieben sich alle Fristen in deinem Plan.',
  su_type:'Was schreibst du?', su_field:'Studiengang (optional)', su_field_ph:'z. B. BWL, Psychologie, Informatik',
  su_topic:'Thema (optional)', su_topic_ph:'Noch offen? Kein Problem, das klären wir in Phase 1.',
  su_start:'Beginn', su_due:'Abgabe', su_due_hint:'Richtwert für eine {type}: etwa {w} Wochen. Trag dein echtes Abgabedatum ein, sobald du es kennst.',
  su_stage:'Wie weit bist du schon?', su_go:'Meinen Plan erstellen', su_save:'Speichern', su_only:'Nur Literatur suchen ›',
  su_err_dates:'Die Abgabe muss nach dem Beginn liegen', su_reset:'Thesis löschen und neu beginnen', su_reset_q:'Wirklich alles zur Thesis löschen? Deine Recherchen bleiben erhalten.', su_reset_yes:'Ja, löschen',
  t_reset:'Thesis gelöscht', t_plan:'Dein Plan ist fertig', t_saved:'Gespeichert',
  h_days:'Noch <b>{n} Tage</b> bis zur Abgabe am {d}', h_day1:'Noch <b>1 Tag</b> bis zur Abgabe am {d}', h_today:'<b>Heute</b> ist Abgabe!',
  h_before:'Dein Plan startet am {d}. Abgabe am {e}.', h_over:'<b>Das Abgabedatum ({d}) ist vorbei.</b> Stimmt es noch? Dann passe deinen Plan an.',
  h_prog:'{p} % erledigt', h_prog_n:'{d} von {n} Aufgaben', h_notopic:'Thema noch offen', h_now:'Jetzt dran', h_now_p:'Phase {n} · {p}',
  h_alldone:'Alle Aufgaben erledigt. Glückwunsch zu deiner fertigen Arbeit!', h_phases:'Dein Fahrplan', h_todayl:'Heute', h_edit:'Plan bearbeiten',
  tl_src:'Quellen gespeichert', tl_q:'Forschungsfrage', tl_q_set:'steht', tl_q_miss:'fehlt noch', tl_w:'Wörter geschrieben',
  h_missing_sum:'Was der Begleiter noch nicht kann',
  h_missing:'<ul><li><b>Inhaltliches Feedback</b> zu Frage, Gliederung oder Text durch eine KI. Dafür braucht es einen Server mit API-Schlüssel.</li><li><b>Erinnerungen</b> per E-Mail oder Push. Dafür braucht es einen Server.</li><li><b>Konto und Sync</b> zwischen Geräten. Alles bleibt in diesem Browser.</li><li><b>Plagiatsprüfung.</b> Das bieten nur spezielle Dienste.</li><li><b>Regeln deiner Hochschule</b> (Fristen, Umfang, Form) kennt der Begleiter nicht. Die Fristen hier sind Richtwerte.</li></ul>',
  due_in:'in {n} Tagen', due_tom:'morgen', due_today:'heute', due_late:'{n} Tage überfällig', due_late1:'1 Tag überfällig', due_at:'bis {d}', due_after:'nach der Abgabe', due_done:'erledigt',
  ph_count:'{d}/{n} erledigt', opt:'optional',
  tk_phase:'Phase {n} · {p}', tk_how:'So gehst du vor', tk_notes:'Deine Notizen', tk_notes_ph:'Gedanken, offene Fragen, Absprachen …',
  tk_done:'Als erledigt markieren', tk_isdone:'✓ Erledigt – wieder öffnen', tk_checklist:'Checkliste', tk_auto:'Wird automatisch gespeichert.',
  t_done:'Erledigt. Weiter so!', t_open:'Wieder geöffnet', t_cl_done:'Alle Punkte abgehakt – Aufgabe erledigt',
  id_h:'Deine Ideen', id_ph:'Neue Themenidee …', id_add:'Hinzufügen', id_count:'Literatur zählen', id_pick:'Als Thema wählen', id_picked:'Dein Thema',
  id_empty:'Noch keine Ideen. Schreib einfach los, Stichworte reichen.', id_counting:'Zähle …', t_topic_set:'Thema übernommen',
  cnt_res:'ca. <b>{n}</b> wissenschaftliche Treffer', cnt_low:'sehr wenig – Thema anders benennen oder breiter fassen', cnt_mid:'gute Menge für eine Abschlussarbeit', cnt_high:'sehr viel – Thema später weiter eingrenzen',
  cnt_err:'Zählen gerade nicht möglich (keine Verbindung)', cnt_note:'„Literatur zählen“ ist ein grober Richtwert aus OpenAlex (Titel und Abstract).',
  bs_topic:'Dein Thema', bs_none:'Noch kein Thema gewählt. Sammle zuerst ein paar Ideen.', bs_go:'Grundrecherche starten', bs_hist:'Deine bisherigen Recherchen', bs_go_ideas:'Zu den Themenideen',
  ti_l:'Dein Arbeitstitel', ti_ph:'z. B. Social-Media-Marketing und Markenloyalität: Eine Befragung von Studierenden',
  tc_len_ok:'Länge passt ({n} Wörter)', tc_len_short:'Eher kurz ({n} Wörter). Ein Untertitel kann helfen.', tc_len_long:'Eher lang ({n} Wörter). Kürzen und das Wichtigste nach vorn.',
  tc_scope_ok:'Eingrenzung erkennbar', tc_scope_no:'Eingrenzung fehlt noch: Für wen, wo oder mit welcher Methode?', tc_vague_ok:'Keine vagen Füllwörter', tc_vague_no:'Vage Wörter wie „Aspekte“ oder „verschiedene“ besser ersetzen',
  q_build:'Frage bauen', q_x:'Was untersuchst du? (Ursache oder Gegenstand)', q_x_ph:'z. B. Social-Media-Marketing', q_y:'Worauf wirkt es? (Wirkung oder Ergebnis)', q_y_ph:'z. B. die Markenloyalität',
  q_z:'Bei wem oder wo? (Eingrenzung)', q_z_ph:'z. B. Studierenden in Deutschland', q_sugg:'Vorschläge – zum Übernehmen antippen', q_own:'Deine Forschungsfrage', q_own_ph:'Wie …?',
  q_search:'Literatur zu dieser Frage suchen', q_note:'Die Prüfung arbeitet mit einfachen Regeln. Eine inhaltliche Bewertung durch eine KI bräuchte einen Server mit API-Schlüssel.',
  qc_mark_ok:'Endet mit Fragezeichen', qc_mark_no:'Am Ende fehlt ein Fragezeichen', qc_open_ok:'Offene Frage, keine Ja-/Nein-Frage', qc_open_no:'Klingt nach Ja-/Nein-Frage oder Aussage. Besser mit Wie, Welche, Inwiefern oder Warum beginnen.',
  qc_len_ok:'Länge passt', qc_len_short:'Sehr kurz – vermutlich noch zu allgemein', qc_len_long:'Sehr lang – lieber in Haupt- und Unterfragen teilen',
  qc_scope_ok:'Eingrenzung erkennbar', qc_scope_no:'Eingrenzung fehlt: Für wen, wo oder in welchem Zeitraum?', qc_one_ok:'Eine klare Frage', qc_one_no:'Mehrere Fragen in einer – auf eine Hauptfrage konzentrieren',
  sp_name:'Name', sp_name_ph:'z. B. Prof. Dr. Muster', sp_mail:'E-Mail', sp_chair:'Lehrstuhl oder Institut', sp_status:'Stand', sp_s0:'Noch offen', sp_s1:'Angefragt', sp_s2:'Zugesagt',
  sp_tpl:'Vorlage für deine Anfrage', sp_copy:'Text kopieren', sp_mailto:'Im Mail-Programm öffnen', t_copied:'Kopiert', t_sup_ok:'Betreuung steht – Aufgabe erledigt',
  sp_note:'Die Vorlage nutzt deine Angaben aus dem Plan. Lies sie vor dem Senden durch und passe sie an.',
  ol_tpl:'Vorlage', ol_apply:'Vorlage übernehmen', ol_apply_yes:'Ja, Gliederung ersetzen', ol_apply_q:'Deine aktuelle Gliederung wird dabei ersetzt.', ol_h:'Deine Gliederung',
  ol_total:'Umfang gesamt (Wörter)', ol_total_hint:'Richtwert für eine {type}: ca. {w} Wörter. Maßgeblich ist deine Prüfungsordnung.', ol_add:'+ Kapitel', ol_copy:'Gliederung kopieren',
  ol_empty:'Noch keine Gliederung. Wähle oben eine Vorlage als Start.', ol_sum:'{p} % verteilt · ≈ {w} Wörter', ol_sum_warn:'{p} % verteilt – die Anteile sollten zusammen 100 % ergeben', ol_col_t:'Kapitel', ol_col_p:'Anteil %', ol_new:'Neues Kapitel',
  rg_date:'Angemeldet am', rg_due_hint:'Hat sich dein offizielles Abgabedatum geändert? Dann passe es unter „Plan bearbeiten“ an.',
  lt_count:'<b>{n}</b> von etwa {g} Quellen gespeichert', lt_new:'Neue Recherche', lt_q:'Mit Forschungsfrage suchen', lt_open:'Literaturverzeichnis öffnen',
  ds_pick:'Welche Methode passt zu deiner Frage?', ds_none:'Noch keine Methode gewählt.', ds_go:'Forschungsdesign wählen', ds_your:'Deine Methode: <b>{m}</b>', ds_change:'ändern',
  dr_h:'Schreibfortschritt', dr_none:'Lege zuerst eine Gliederung an. Dann trägst du hier pro Kapitel ein, wie viele Wörter du schon hast.', dr_go_outline:'Zur Gliederung',
  dr_total:'<b>{w}</b> von {g} Wörtern', dr_goal:'Ziel ≈ {n} Wörter', dr_words:'Wörter', dr_rate:'Für die Rohfassung bis {d} brauchst du etwa <b>{n} Wörter pro Tag</b>.', dr_rate_done:'Ziel für die Rohfassung erreicht.',
  dr_hint:'Die Wortzahl zeigt dein Schreibprogramm an (z. B. Word: Überprüfen › Wörter zählen).',
  sc_go:'Literaturverzeichnis prüfen', sc_saved:'Die {n} Quellen aus deiner Liste sind schon geprüft, weil sie aus der Recherche stammen.',
  li_kick:'Literatur', li_h:'Dein Literaturverzeichnis', li_p:'Alle Quellen, die du in deinen Recherchen mit „Zu meiner Liste“ gespeichert hast: {n} von etwa {g}.',
  li_from:'aus: {p}', li_empty:'Noch keine Quellen gespeichert. Starte eine Recherche und tippe bei passenden Treffern auf „Zu meiner Liste“.', li_check:'Eigene Angaben prüfen', li_open:'Öffnen'
});
Object.assign(STR.en, {
  doc_title:'PaperScout – Thesis companion', menu:'Menu', side_thesis:'My thesis', side_archive:'Searches', projects_n:'{n} searches',
  new_project:'+ New search', proto_note:'Prototype · Everything stays saved in this browser',
  arch_empty:'No searches yet. They are saved here.', arch_deleted:'Search deleted', arch_renamed:'Search renamed', arch_name_ph:'Name of the search',
  watch_note:'This list belongs to this search. All saved sources are collected in your thesis bibliography.',
  nv_home:'Overview', nv_lit:'Bibliography', nv_setup:'Set up thesis',
  su_kick:'Thesis companion', su_h:'We guide you through your thesis', su_p:'Tell us what you are writing and when it is due. We turn that into your personal plan, from topic to submission.',
  su_h_edit:'Edit plan', su_p_edit:'Changing the dates moves all deadlines in your plan.',
  su_type:'What are you writing?', su_field:'Degree programme (optional)', su_field_ph:'e.g. Business, Psychology, Computer Science',
  su_topic:'Topic (optional)', su_topic_ph:'Not sure yet? No problem, phase 1 covers that.',
  su_start:'Start', su_due:'Due date', su_due_hint:'Typical for a {type}: about {w} weeks. Enter your real due date once you know it.',
  su_stage:'How far along are you?', su_go:'Create my plan', su_save:'Save', su_only:'Just search literature ›',
  su_err_dates:'The due date must be after the start', su_reset:'Delete thesis and start over', su_reset_q:'Really delete everything about the thesis? Your searches are kept.', su_reset_yes:'Yes, delete',
  t_reset:'Thesis deleted', t_plan:'Your plan is ready', t_saved:'Saved',
  h_days:'<b>{n} days</b> left until your due date, {d}', h_day1:'<b>1 day</b> left until your due date, {d}', h_today:'Your thesis is due <b>today</b>!',
  h_before:'Your plan starts on {d}. Due on {e}.', h_over:'<b>The due date ({d}) has passed.</b> Is it still right? Then adjust your plan.',
  h_prog:'{p}% done', h_prog_n:'{d} of {n} tasks', h_notopic:'Topic still open', h_now:'Up next', h_now_p:'Phase {n} · {p}',
  h_alldone:'All tasks done. Congratulations on finishing your thesis!', h_phases:'Your roadmap', h_todayl:'Today', h_edit:'Edit plan',
  tl_src:'sources saved', tl_q:'Research question', tl_q_set:'set', tl_q_miss:'missing', tl_w:'words written',
  h_missing_sum:'What the companion can’t do yet',
  h_missing:'<ul><li><b>Feedback on content</b> for your question, outline or text from an AI. That needs a server with an API key.</li><li><b>Reminders</b> by email or push. That needs a server.</li><li><b>Account and sync</b> across devices. Everything stays in this browser.</li><li><b>Plagiarism check.</b> Only specialised services offer that.</li><li><b>Your university’s rules</b> (deadlines, length, format) are unknown to the companion. The deadlines here are guidelines.</li></ul>',
  due_in:'in {n} days', due_tom:'tomorrow', due_today:'today', due_late:'{n} days overdue', due_late1:'1 day overdue', due_at:'by {d}', due_after:'after submission', due_done:'done',
  ph_count:'{d}/{n} done', opt:'optional',
  tk_phase:'Phase {n} · {p}', tk_how:'How to approach it', tk_notes:'Your notes', tk_notes_ph:'Thoughts, open questions, agreements …',
  tk_done:'Mark as done', tk_isdone:'✓ Done – reopen', tk_checklist:'Checklist', tk_auto:'Saved automatically.',
  t_done:'Done. Keep it up!', t_open:'Reopened', t_cl_done:'All items ticked – task done',
  id_h:'Your ideas', id_ph:'New topic idea …', id_add:'Add', id_count:'Count literature', id_pick:'Choose as topic', id_picked:'Your topic',
  id_empty:'No ideas yet. Just start typing, keywords are enough.', id_counting:'Counting …', t_topic_set:'Topic set',
  cnt_res:'about <b>{n}</b> scholarly results', cnt_low:'very few – rename the topic or widen it', cnt_mid:'a good amount for a thesis', cnt_high:'a lot – narrow the topic down later',
  cnt_err:'Counting is not possible right now (no connection)', cnt_note:'“Count literature” is a rough estimate from OpenAlex (title and abstract).',
  bs_topic:'Your topic', bs_none:'No topic chosen yet. Collect a few ideas first.', bs_go:'Start background search', bs_hist:'Your searches so far', bs_go_ideas:'Go to topic ideas',
  ti_l:'Your working title', ti_ph:'e.g. Social media marketing and brand loyalty: A survey of university students',
  tc_len_ok:'Length is fine ({n} words)', tc_len_short:'Rather short ({n} words). A subtitle can help.', tc_len_long:'Rather long ({n} words). Shorten it and put the key point first.',
  tc_scope_ok:'Scope is clear', tc_scope_no:'Scope still missing: for whom, where or with which method?', tc_vague_ok:'No vague filler words', tc_vague_no:'Replace vague words like “aspects” or “various”',
  q_build:'Build a question', q_x:'What are you studying? (cause or subject)', q_x_ph:'e.g. social media marketing', q_y:'What does it affect? (effect or outcome)', q_y_ph:'e.g. brand loyalty',
  q_z:'Among whom or where? (scope)', q_z_ph:'e.g. university students in Germany', q_sugg:'Suggestions – tap to use', q_own:'Your research question', q_own_ph:'How …?',
  q_search:'Search literature for this question', q_note:'The check uses simple rules. An AI review of the content would need a server with an API key.',
  qc_mark_ok:'Ends with a question mark', qc_mark_no:'A question mark is missing at the end', qc_open_ok:'Open question, not yes/no', qc_open_no:'Sounds like a yes/no question or a statement. Better start with How, What, Which, Why or To what extent.',
  qc_len_ok:'Length is fine', qc_len_short:'Very short – probably still too broad', qc_len_long:'Very long – split it into a main question and sub-questions',
  qc_scope_ok:'Scope is clear', qc_scope_no:'Scope missing: for whom, where or in which period?', qc_one_ok:'One clear question', qc_one_no:'Several questions in one – focus on one main question',
  sp_name:'Name', sp_name_ph:'e.g. Prof. Sample', sp_mail:'Email', sp_chair:'Chair or department', sp_status:'Status', sp_s0:'Open', sp_s1:'Asked', sp_s2:'Agreed',
  sp_tpl:'Template for your request', sp_copy:'Copy text', sp_mailto:'Open in mail app', t_copied:'Copied', t_sup_ok:'Supervisor confirmed – task done',
  sp_note:'The template uses the details from your plan. Read it through and adapt it before sending.',
  ol_tpl:'Template', ol_apply:'Use template', ol_apply_yes:'Yes, replace outline', ol_apply_q:'This replaces your current outline.', ol_h:'Your outline',
  ol_total:'Total length (words)', ol_total_hint:'Typical for a {type}: about {w} words. Your examination regulations decide.', ol_add:'+ Chapter', ol_copy:'Copy outline',
  ol_empty:'No outline yet. Pick a template above to start.', ol_sum:'{p}% assigned · ≈ {w} words', ol_sum_warn:'{p}% assigned – the shares should add up to 100%', ol_col_t:'Chapter', ol_col_p:'Share %', ol_new:'New chapter',
  rg_date:'Registered on', rg_due_hint:'Has your official due date changed? Update it under “Edit plan”.',
  lt_count:'<b>{n}</b> of about {g} sources saved', lt_new:'New search', lt_q:'Search with research question', lt_open:'Open bibliography',
  ds_pick:'Which method fits your question?', ds_none:'No method chosen yet.', ds_go:'Choose research design', ds_your:'Your method: <b>{m}</b>', ds_change:'change',
  dr_h:'Writing progress', dr_none:'Create an outline first. Then you can enter how many words each chapter has.', dr_go_outline:'Go to outline',
  dr_total:'<b>{w}</b> of {g} words', dr_goal:'Goal ≈ {n} words', dr_words:'Words', dr_rate:'To finish the first draft by {d} you need about <b>{n} words per day</b>.', dr_rate_done:'First-draft goal reached.',
  dr_hint:'Your word processor shows the word count (e.g. Word: Review › Word Count).',
  sc_go:'Check bibliography', sc_saved:'The {n} sources in your list are already verified because they come from the search.',
  li_kick:'Literature', li_h:'Your bibliography', li_p:'All sources you saved in your searches with “Add to my list”: {n} of about {g}.',
  li_from:'from: {p}', li_empty:'No sources saved yet. Start a search and tap “Add to my list” on fitting results.', li_check:'Check your own references', li_open:'Open'
});
Object.assign(STR.es, {
  doc_title:'PaperScout – Acompañante de tesis', menu:'Menú', side_thesis:'Mi tesis', side_archive:'Búsquedas', projects_n:'{n} búsquedas',
  new_project:'+ Nueva búsqueda', proto_note:'Prototipo · Todo se guarda en este navegador',
  arch_empty:'Aún no hay búsquedas. Se guardan aquí.', arch_deleted:'Búsqueda eliminada', arch_renamed:'Búsqueda renombrada', arch_name_ph:'Nombre de la búsqueda',
  watch_note:'Esta lista pertenece a esta búsqueda. Todas las fuentes guardadas se reúnen en la bibliografía de tu tesis.',
  nv_home:'Resumen', nv_lit:'Bibliografía', nv_setup:'Configurar tesis',
  su_kick:'Acompañante de tesis', su_h:'Te acompañamos en tu trabajo final', su_p:'Cuéntanos qué escribes y para cuándo. Con eso creamos tu plan personal, del tema a la entrega.',
  su_h_edit:'Editar plan', su_p_edit:'Si cambias las fechas, se mueven todos los plazos de tu plan.',
  su_type:'¿Qué escribes?', su_field:'Carrera (opcional)', su_field_ph:'p. ej. Administración, Psicología, Informática',
  su_topic:'Tema (opcional)', su_topic_ph:'¿Aún no lo tienes? Sin problema, lo vemos en la fase 1.',
  su_start:'Inicio', su_due:'Entrega', su_due_hint:'Valor orientativo para un {type}: unas {w} semanas. Pon tu fecha real en cuanto la sepas.',
  su_stage:'¿Hasta dónde has llegado?', su_go:'Crear mi plan', su_save:'Guardar', su_only:'Solo buscar literatura ›',
  su_err_dates:'La entrega debe ser posterior al inicio', su_reset:'Eliminar tesis y empezar de nuevo', su_reset_q:'¿Eliminar todo lo de la tesis? Tus búsquedas se conservan.', su_reset_yes:'Sí, eliminar',
  t_reset:'Tesis eliminada', t_plan:'Tu plan está listo', t_saved:'Guardado',
  h_days:'Quedan <b>{n} días</b> para la entrega el {d}', h_day1:'Queda <b>1 día</b> para la entrega el {d}', h_today:'¡La entrega es <b>hoy</b>!',
  h_before:'Tu plan empieza el {d}. Entrega el {e}.', h_over:'<b>La fecha de entrega ({d}) ya pasó.</b> ¿Sigue siendo correcta? Entonces ajusta tu plan.',
  h_prog:'{p} % hecho', h_prog_n:'{d} de {n} tareas', h_notopic:'Tema aún abierto', h_now:'Ahora toca', h_now_p:'Fase {n} · {p}',
  h_alldone:'Todas las tareas hechas. ¡Enhorabuena por tu trabajo terminado!', h_phases:'Tu hoja de ruta', h_todayl:'Hoy', h_edit:'Editar plan',
  tl_src:'fuentes guardadas', tl_q:'Pregunta de investigación', tl_q_set:'lista', tl_q_miss:'falta', tl_w:'palabras escritas',
  h_missing_sum:'Lo que el acompañante aún no puede hacer',
  h_missing:'<ul><li><b>Comentarios sobre el contenido</b> de tu pregunta, índice o texto por una IA. Requiere un servidor con clave de API.</li><li><b>Recordatorios</b> por correo o push. Requiere un servidor.</li><li><b>Cuenta y sincronización</b> entre dispositivos. Todo queda en este navegador.</li><li><b>Detección de plagio.</b> Solo la ofrecen servicios especializados.</li><li><b>Las normas de tu universidad</b> (plazos, extensión, formato) no las conoce el acompañante. Los plazos son orientativos.</li></ul>',
  due_in:'en {n} días', due_tom:'mañana', due_today:'hoy', due_late:'{n} días de retraso', due_late1:'1 día de retraso', due_at:'hasta el {d}', due_after:'tras la entrega', due_done:'hecho',
  ph_count:'{d}/{n} hechas', opt:'opcional',
  tk_phase:'Fase {n} · {p}', tk_how:'Cómo hacerlo', tk_notes:'Tus notas', tk_notes_ph:'Ideas, dudas, acuerdos …',
  tk_done:'Marcar como hecha', tk_isdone:'✓ Hecha – reabrir', tk_checklist:'Lista de control', tk_auto:'Se guarda automáticamente.',
  t_done:'Hecho. ¡Sigue así!', t_open:'Reabierta', t_cl_done:'Todo marcado – tarea hecha',
  id_h:'Tus ideas', id_ph:'Nueva idea de tema …', id_add:'Añadir', id_count:'Contar literatura', id_pick:'Elegir como tema', id_picked:'Tu tema',
  id_empty:'Aún no hay ideas. Empieza a escribir, bastan palabras clave.', id_counting:'Contando …', t_topic_set:'Tema elegido',
  cnt_res:'unos <b>{n}</b> resultados científicos', cnt_low:'muy pocos – nombra el tema de otra forma o amplíalo', cnt_mid:'buena cantidad para un trabajo final', cnt_high:'muchísimos – acota el tema más adelante',
  cnt_err:'Ahora no se puede contar (sin conexión)', cnt_note:'«Contar literatura» es una estimación aproximada de OpenAlex (título y resumen).',
  bs_topic:'Tu tema', bs_none:'Aún no has elegido tema. Reúne primero algunas ideas.', bs_go:'Iniciar búsqueda básica', bs_hist:'Tus búsquedas hasta ahora', bs_go_ideas:'Ir a las ideas de tema',
  ti_l:'Tu título provisional', ti_ph:'p. ej. Marketing en redes sociales y lealtad de marca: una encuesta a estudiantes',
  tc_len_ok:'Longitud adecuada ({n} palabras)', tc_len_short:'Algo corto ({n} palabras). Un subtítulo puede ayudar.', tc_len_long:'Algo largo ({n} palabras). Acórtalo y pon lo esencial delante.',
  tc_scope_ok:'Delimitación clara', tc_scope_no:'Falta delimitar: ¿para quién, dónde o con qué método?', tc_vague_ok:'Sin palabras vagas', tc_vague_no:'Mejor sustituye palabras vagas como «aspectos» o «varios»',
  q_build:'Construir la pregunta', q_x:'¿Qué estudias? (causa u objeto)', q_x_ph:'p. ej. el marketing en redes sociales', q_y:'¿Sobre qué influye? (efecto o resultado)', q_y_ph:'p. ej. la lealtad de marca',
  q_z:'¿En quién o dónde? (delimitación)', q_z_ph:'p. ej. estudiantes en España', q_sugg:'Sugerencias – pulsa para usar', q_own:'Tu pregunta de investigación', q_own_ph:'¿Cómo …?',
  q_search:'Buscar literatura para esta pregunta', q_note:'La comprobación usa reglas simples. Una valoración del contenido por IA necesitaría un servidor con clave de API.',
  qc_mark_ok:'Termina con signo de interrogación', qc_mark_no:'Falta el signo de interrogación al final', qc_open_ok:'Pregunta abierta, no de sí/no', qc_open_no:'Parece una pregunta de sí/no o una afirmación. Mejor empieza con Cómo, Qué, Cuál, Por qué o En qué medida.',
  qc_len_ok:'Longitud adecuada', qc_len_short:'Muy corta – probablemente aún demasiado general', qc_len_long:'Muy larga – mejor divídela en pregunta principal y subpreguntas',
  qc_scope_ok:'Delimitación clara', qc_scope_no:'Falta delimitar: ¿para quién, dónde o en qué periodo?', qc_one_ok:'Una pregunta clara', qc_one_no:'Varias preguntas en una – céntrate en una principal',
  sp_name:'Nombre', sp_name_ph:'p. ej. Prof. Ejemplo', sp_mail:'Correo', sp_chair:'Cátedra o departamento', sp_status:'Estado', sp_s0:'Pendiente', sp_s1:'Solicitado', sp_s2:'Aceptado',
  sp_tpl:'Plantilla para tu solicitud', sp_copy:'Copiar texto', sp_mailto:'Abrir en el correo', t_copied:'Copiado', t_sup_ok:'Tutor confirmado – tarea hecha',
  sp_note:'La plantilla usa los datos de tu plan. Léela y adáptala antes de enviarla.',
  ol_tpl:'Plantilla', ol_apply:'Usar plantilla', ol_apply_yes:'Sí, sustituir índice', ol_apply_q:'Esto sustituye tu índice actual.', ol_h:'Tu índice',
  ol_total:'Extensión total (palabras)', ol_total_hint:'Orientativo para un {type}: unas {w} palabras. Manda la normativa de tu universidad.', ol_add:'+ Capítulo', ol_copy:'Copiar índice',
  ol_empty:'Aún no hay índice. Elige arriba una plantilla para empezar.', ol_sum:'{p} % repartido · ≈ {w} palabras', ol_sum_warn:'{p} % repartido – las partes deberían sumar 100 %', ol_col_t:'Capítulo', ol_col_p:'Parte %', ol_new:'Nuevo capítulo',
  rg_date:'Inscrito el', rg_due_hint:'¿Ha cambiado tu fecha oficial de entrega? Actualízala en «Editar plan».',
  lt_count:'<b>{n}</b> de unas {g} fuentes guardadas', lt_new:'Nueva búsqueda', lt_q:'Buscar con la pregunta', lt_open:'Abrir bibliografía',
  ds_pick:'¿Qué método encaja con tu pregunta?', ds_none:'Aún no has elegido método.', ds_go:'Elegir diseño de investigación', ds_your:'Tu método: <b>{m}</b>', ds_change:'cambiar',
  dr_h:'Progreso de escritura', dr_none:'Crea primero un índice. Luego anotas aquí cuántas palabras tiene cada capítulo.', dr_go_outline:'Ir al índice',
  dr_total:'<b>{w}</b> de {g} palabras', dr_goal:'Meta ≈ {n} palabras', dr_words:'Palabras', dr_rate:'Para terminar el borrador el {d} necesitas unas <b>{n} palabras al día</b>.', dr_rate_done:'Meta del borrador alcanzada.',
  dr_hint:'Tu procesador de texto muestra el número de palabras (p. ej. Word: Revisar › Contar palabras).',
  sc_go:'Comprobar bibliografía', sc_saved:'Las {n} fuentes de tu lista ya están comprobadas porque vienen de la búsqueda.',
  li_kick:'Literatura', li_h:'Tu bibliografía', li_p:'Todas las fuentes que guardaste en tus búsquedas con «Añadir a mi lista»: {n} de unas {g}.',
  li_from:'de: {p}', li_empty:'Aún no hay fuentes guardadas. Inicia una búsqueda y pulsa «Añadir a mi lista» en los resultados que encajen.', li_check:'Comprobar tus referencias', li_open:'Abrir'
});

/* ---------- Demo-Version (eigener Link /v4-demo/, eigener Speicher, Beispieldaten) ---------- */
const DEMO = !!window.PS_DEMO;
// Übersicht: ein großer nächster Schritt
Object.assign(STR.de, {nx_l:'Als Nächstes', nx_open:'Aufgabe öffnen', nx_search:'Quellen suchen', nx_basic:'Grundrecherche starten', nx_after:'Danach', nx_src:'{n} von {g} Quellen gemerkt'});
Object.assign(STR.en, {nx_l:'Next up', nx_open:'Open task', nx_search:'Find sources', nx_basic:'Start background search', nx_after:'After that', nx_src:'{n} of {g} sources saved'});
Object.assign(STR.es, {nx_l:'Lo siguiente', nx_open:'Abrir tarea', nx_search:'Buscar fuentes', nx_basic:'Empezar búsqueda básica', nx_after:'Después', nx_src:'{n} de {g} fuentes guardadas'});
// Übersicht: Suchfeld mit der Forschungsfrage
Object.assign(STR.de, {hs_l:'Literatur finden', hs_ph:'Thema oder Frage eingeben', hs_go:'Suchen', hs_own:'Eigene Quelle prüfen', hs_q:'Aus meiner Forschungsfrage'});
Object.assign(STR.en, {hs_l:'Find literature', hs_ph:'Enter a topic or question', hs_go:'Search', hs_own:'Check my own source', hs_q:'From my research question'});
Object.assign(STR.es, {hs_l:'Encontrar literatura', hs_ph:'Escribe un tema o una pregunta', hs_go:'Buscar', hs_own:'Comprobar fuente propia', hs_q:'Desde mi pregunta'});
// Zeitleiste: Meilensteine, Puffer, Daten anklickbar
Object.assign(STR.de, {ms_reg:'Anmeldung {d}', ms_reg_open:'Anmeldung: Datum noch offen', ms_buf:'Puffer für Korrektur und Druck ab {d}', ms_edit:'Datum ändern'});
Object.assign(STR.en, {ms_reg:'Registration {d}', ms_reg_open:'Registration: date still open', ms_buf:'Buffer for revision and printing from {d}', ms_edit:'Change date'});
Object.assign(STR.es, {ms_reg:'Inscripción {d}', ms_reg_open:'Inscripción: fecha aún abierta', ms_buf:'Margen para corrección e impresión desde {d}', ms_edit:'Cambiar fecha'});
// Einrichten: eigene Situation frei beschreiben
Object.assign(STR.de, {st_own:'Eigene Situation', st_own_l:'Beschreib kurz, wo du gerade stehst', st_own_ph:'z. B. Ich habe ein Thema, suche aber noch eine Betreuung. Die Anmeldung ist im Januar.', st_own_hint:'Dein Plan startet beim ersten Schritt. Was du schon erledigt hast, hakst du danach einfach ab.', st_sit:'Deine Situation', st_sit_opt:'Deine Situation (optional)'});
Object.assign(STR.en, {st_own:'My own situation', st_own_l:'Briefly describe where you are right now', st_own_ph:'e.g. I have a topic but am still looking for a supervisor. Registration is in January.', st_own_hint:'Your plan starts at the first step. Simply tick off what you have already done.', st_sit:'Your situation', st_sit_opt:'Your situation (optional)'});
Object.assign(STR.es, {st_own:'Mi situación', st_own_l:'Describe brevemente dónde estás ahora', st_own_ph:'p. ej. Tengo tema, pero aún busco tutor/a. La inscripción es en enero.', st_own_hint:'Tu plan empieza en el primer paso. Lo que ya hayas hecho, simplemente márcalo después.', st_sit:'Tu situación', st_sit_opt:'Tu situación (opcional)'});
const ICO_PEN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
// Zeitraum direkt unter Phase 1 (Start) ändern
Object.assign(STR.de, {ph_dates:'Dein Zeitraum', ph_dates_hint:'Beginn oder Abgabe verschoben? Trag das neue Datum hier ein. Alle Fristen im Plan passen sich automatisch an.', t_dates:'Zeitraum gespeichert, Fristen angepasst'});
Object.assign(STR.en, {ph_dates:'Your time frame', ph_dates_hint:'Start or due date changed? Enter the new date here. All deadlines in your plan adjust automatically.', t_dates:'Time frame saved, deadlines adjusted'});
Object.assign(STR.es, {ph_dates:'Tu periodo', ph_dates_hint:'¿Cambió el inicio o la entrega? Pon la nueva fecha aquí. Todos los plazos de tu plan se ajustan solos.', t_dates:'Periodo guardado, plazos ajustados'});
Object.assign(STR.de, {demo_s:'Beispieldaten. Deine Änderungen bleiben nur in diesem Browser.', demo_l:'Demo', demo_p:'Du siehst eine Beispiel-Thesis mit Beispieldaten. Probier alles aus: Deine Änderungen bleiben nur in diesem Browser und berühren die echte Version nicht.', demo_reset:'Demo zurücksetzen', t_demo_reset:'Demo zurückgesetzt'});
Object.assign(STR.en, {demo_s:'Sample data. Your changes stay in this browser only.', demo_l:'Demo', demo_p:'You are looking at an example thesis with sample data. Try everything: your changes stay in this browser only and don’t touch the real version.', demo_reset:'Reset demo', t_demo_reset:'Demo reset'});
Object.assign(STR.es, {demo_s:'Datos de ejemplo. Tus cambios solo quedan en este navegador.', demo_l:'Demo', demo_p:'Estás viendo una tesis de ejemplo con datos de muestra. Pruébalo todo: tus cambios solo quedan en este navegador y no tocan la versión real.', demo_reset:'Reiniciar demo', t_demo_reset:'Demo reiniciada'});
if(DEMO){ ['de','en','es'].forEach(l=>{ STR[l].doc_title = STR[l].doc_title + ' (Demo)'; }); }

/* ---------- Art der Arbeit (Richtwerte, maßgeblich ist die Prüfungsordnung) ---------- */
const TYPES = {
  ba:{t:{de:'Bachelorarbeit', en:'Bachelor’s thesis', es:'Trabajo de fin de grado'}, tl:{de:'Bachelorarbeit', en:'bachelor’s thesis', es:'trabajo de fin de grado'}, weeks:12, words:12000, src:30},
  ma:{t:{de:'Masterarbeit', en:'Master’s thesis', es:'Trabajo de fin de máster'}, tl:{de:'Masterarbeit', en:'master’s thesis', es:'trabajo de fin de máster'}, weeks:24, words:22000, src:50},
  ha:{t:{de:'Haus- oder Seminararbeit', en:'Term or seminar paper', es:'Trabajo de seminario'}, tl:{de:'Hausarbeit', en:'term paper', es:'trabajo de seminario'}, weeks:6, words:5000, src:15}
};

/* ---------- Die vier Phasen (Ablauf wie im idealtypischen Modell; Zeitanteile wie im 8-Monats-Plan) ---------- */
const PHASES = [
  {f:[0,.12], t:{de:'Start', en:'Getting started', es:'Inicio'}, s:{de:'Start', en:'Start', es:'Inicio'}, d:{de:'Thema finden und eingrenzen', en:'Find and narrow down a topic', es:'Encontrar y acotar el tema'}},
  {f:[.12,.40], t:{de:'Vorbereitung', en:'Preparation', es:'Preparación'}, s:{de:'Vorbereitung', en:'Preparation', es:'Preparación'}, d:{de:'Frage, Betreuung, Gliederung, Anmeldung, Literatur', en:'Question, supervisor, outline, registration, literature', es:'Pregunta, tutor, índice, inscripción, literatura'}},
  {f:[.40,.88], t:{de:'Bearbeitung', en:'Research & writing', es:'Desarrollo'}, s:{de:'Bearbeitung', en:'Writing', es:'Desarrollo'}, d:{de:'Methode, Theorie, Forschung, Rohfassung', en:'Method, theory, research, first draft', es:'Método, teoría, investigación, borrador'}},
  {f:[.88,1], t:{de:'Korrektur & Abgabe', en:'Revision & submission', es:'Revisión y entrega'}, s:{de:'Korrektur', en:'Revision', es:'Revisión'}, d:{de:'Prüfen, drucken, abgeben', en:'Check, print, submit', es:'Revisar, imprimir, entregar'}}
];

/* ---------- Aufgaben: at = Anteil der Gesamtzeit, zu dem die Aufgabe fertig sein sollte ---------- */
const TASKS = [
  {id:'topic', ph:0, at:.05, tool:'ideas',
    t:{de:'Themenideen sammeln', en:'Collect topic ideas', es:'Reunir ideas de tema'},
    why:{de:'Ein gutes Thema interessiert dich, passt zu deinem Fach und lässt sich in der verfügbaren Zeit bearbeiten. Sammle erst mehrere Ideen, bevor du dich festlegst.', en:'A good topic interests you, fits your field and can be done in the time you have. Collect several ideas before you commit.', es:'Un buen tema te interesa, encaja con tu carrera y se puede trabajar en el tiempo disponible. Reúne varias ideas antes de decidirte.'},
    tips:{de:['Schau in Vorlesungen, alte Hausarbeiten und Themenausschreibungen der Lehrstühle.','Notiere 3–5 Ideen, auch unfertige.','Prüf mit „Literatur zählen“, ob es genug Forschung gibt.','Wähle die Idee, die dich am meisten interessiert und genug Literatur hat.'],
          en:['Look at lectures, old term papers and topics posted by chairs.','Write down 3–5 ideas, even rough ones.','Use “Count literature” to see if there is enough research.','Choose the idea that interests you most and has enough literature.'],
          es:['Revisa asignaturas, trabajos anteriores y temas que ofrecen las cátedras.','Anota 3–5 ideas, aunque estén sin pulir.','Usa «Contar literatura» para ver si hay suficiente investigación.','Elige la idea que más te interese y tenga suficiente literatura.']}},
  {id:'basic', ph:0, at:.09, tool:'basic',
    t:{de:'Grundrecherche', en:'Background search', es:'Búsqueda básica'},
    why:{de:'Mit einer ersten Suche siehst du, was es zu deinem Thema schon gibt, welche Begriffe die Forschung benutzt und wo noch Lücken sind.', en:'A first search shows what already exists on your topic, which terms researchers use and where the gaps are.', es:'Una primera búsqueda muestra qué existe ya sobre tu tema, qué términos usa la investigación y dónde hay huecos.'},
    tips:{de:['Lies zuerst Überblicksartikel (Reviews) und die meistzitierten Papers.','Notiere Fachbegriffe, die immer wieder vorkommen. Sie helfen bei späteren Suchen.','Achte darauf, welche Fragen offen bleiben. Dort liegt oft deine Forschungslücke.'],
          en:['Read review articles and the most cited papers first.','Note technical terms that keep coming up. They help in later searches.','Watch for questions that remain open. That is often where your research gap is.'],
          es:['Lee primero artículos de revisión y los papers más citados.','Anota los términos técnicos que se repiten. Te ayudarán en búsquedas posteriores.','Fíjate en las preguntas que quedan abiertas. Ahí suele estar tu hueco de investigación.']}},
  {id:'title', ph:0, at:.12, tool:'title',
    t:{de:'Arbeitstitel formulieren', en:'Write a working title', es:'Formular el título provisional'},
    why:{de:'Der Arbeitstitel grenzt dein Thema ein. Er darf sich später noch ändern, hilft aber jetzt bei Betreuung und Anmeldung.', en:'The working title narrows your topic. It may still change later, but it helps now with your supervisor and registration.', es:'El título provisional delimita tu tema. Puede cambiar más adelante, pero ahora ayuda con el tutor y la inscripción.'},
    tips:{de:['Bewährt: Der Haupttitel nennt das Thema, der Untertitel die Eingrenzung oder Methode.','Vermeide Abkürzungen und Wörter, die nur Insider verstehen.','Lies den Titel laut vor: Versteht jemand aus deinem Studiengang sofort, worum es geht?'],
          en:['Proven pattern: the main title names the topic, the subtitle the scope or method.','Avoid abbreviations and insider words.','Read the title out loud: would someone from your programme get it straight away?'],
          es:['Funciona bien: el título nombra el tema y el subtítulo la delimitación o el método.','Evita abreviaturas y palabras que solo entiendan expertos.','Lee el título en voz alta: ¿alguien de tu carrera lo entiende al instante?']}},
  {id:'question', ph:1, at:.16, tool:'question',
    t:{de:'Forschungsfrage formulieren', en:'Formulate the research question', es:'Formular la pregunta de investigación'},
    why:{de:'Die Forschungsfrage ist das Herz deiner Arbeit. Alles in der Arbeit dient dazu, sie zu beantworten, und im Fazit beantwortest du sie.', en:'The research question is the heart of your thesis. Everything in it serves to answer it, and your conclusion does.', es:'La pregunta de investigación es el corazón de tu trabajo. Todo sirve para responderla, y la conclusión la responde.'},
    tips:{de:['Offene Frage mit Wie, Welche, Inwiefern oder Warum, keine Ja-/Nein-Frage.','Grenze ein: Für wen, wo, in welchem Zeitraum?','Sie muss mit deinen Mitteln und in deiner Zeit beantwortbar sein.'],
          en:['An open question with How, What, Which, Why or To what extent, not yes/no.','Narrow it: for whom, where, in which period?','It must be answerable with your means and in your time.'],
          es:['Pregunta abierta con Cómo, Qué, Cuál, Por qué o En qué medida, no de sí/no.','Delimítala: ¿para quién, dónde, en qué periodo?','Debe poder responderse con tus medios y en tu tiempo.']}},
  {id:'sup', ph:1, at:.19, tool:'sup',
    t:{de:'Betreuer:in finden', en:'Find a supervisor', es:'Encontrar tutor/a'},
    why:{de:'Die Betreuung begleitet deine Arbeit und bewertet sie meist auch. Frag früh an, denn beliebte Lehrstühle sind schnell voll.', en:'Your supervisor guides your thesis and usually grades it too. Ask early, popular chairs fill up quickly.', es:'Tu tutor/a acompaña tu trabajo y normalmente también lo evalúa. Pregunta pronto: las cátedras populares se llenan rápido.'},
    tips:{de:['Bereite 1–2 Themenideen und eine erste Forschungsfrage vor.','Schreib kurz und konkret: Thema, Art der Arbeit, gewünschter Zeitraum.','Kläre im ersten Gespräch Erwartungen, Umfang, Zitierstil und Termine für Rückmeldungen.'],
          en:['Prepare 1–2 topic ideas and a first research question.','Keep it short and specific: topic, type of thesis, planned period.','In the first meeting, clarify expectations, length, citation style and feedback dates.'],
          es:['Prepara 1–2 ideas de tema y una primera pregunta de investigación.','Sé breve y concreto: tema, tipo de trabajo, periodo previsto.','En la primera reunión aclara expectativas, extensión, estilo de citas y fechas de revisión.']}},
  {id:'outline', ph:1, at:.24, tool:'outline',
    t:{de:'Gliederung erstellen', en:'Create an outline', es:'Crear el índice'},
    why:{de:'Die Gliederung ist dein Grobkonzept. Sie zeigt den roten Faden und hilft dir, Umfang und Zeit pro Kapitel zu planen.', en:'The outline is your rough concept. It shows the common thread and helps you plan length and time per chapter.', es:'El índice es tu esquema general. Muestra el hilo conductor y te ayuda a planificar extensión y tiempo por capítulo.'},
    tips:{de:['Wähle eine Vorlage passend zu deiner Methode und pass sie an.','Jedes Kapitel sollte zur Antwort auf deine Forschungsfrage beitragen.','Besprich die Gliederung mit deiner Betreuung, bevor du viel schreibst.'],
          en:['Pick a template that fits your method and adapt it.','Every chapter should help answer your research question.','Discuss the outline with your supervisor before writing a lot.'],
          es:['Elige una plantilla según tu método y adáptala.','Cada capítulo debe ayudar a responder tu pregunta.','Comenta el índice con tu tutor/a antes de escribir mucho.']}},
  {id:'register', ph:1, at:.27, tool:'register',
    t:{de:'Arbeit anmelden', en:'Register your thesis', es:'Inscribir el trabajo'},
    why:{de:'Mit der Anmeldung beim Prüfungsamt beginnt meist die offizielle Bearbeitungszeit. Ab dann läuft die Abgabefrist.', en:'Registering with the examination office usually starts the official working period. From then on, the deadline runs.', es:'Con la inscripción oficial suele empezar el plazo oficial. Desde ese momento corre la fecha de entrega.'},
    tips:{de:['Fristen und Formulare stehen in deiner Prüfungsordnung oder beim Prüfungsamt.','Meist brauchst du Titel, Betreuung und Unterschriften.','Trag danach das offizielle Abgabedatum im Plan ein.'],
          en:['Deadlines and forms are in your examination regulations or at the examination office.','You usually need the title, a supervisor and signatures.','Afterwards, enter the official due date in your plan.'],
          es:['Plazos y formularios están en tu normativa o en la secretaría.','Normalmente necesitas título, tutor/a y firmas.','Después, pon la fecha oficial de entrega en tu plan.']},
    cl:{de:['Prüfungsordnung gelesen (Umfang, Fristen, Form)','Anmeldeformular ausgefüllt','Unterschrift der Betreuung','Beim Prüfungsamt eingereicht','Offizielles Abgabedatum im Plan eingetragen'],
        en:['Read the examination regulations (length, deadlines, format)','Filled in the registration form','Got the supervisor’s signature','Submitted to the examination office','Entered the official due date in the plan'],
        es:['Normativa leída (extensión, plazos, formato)','Formulario de inscripción rellenado','Firma del tutor/a','Entregado en secretaría','Fecha oficial de entrega anotada en el plan']}},
  {id:'lit', ph:1, at:.40, tool:'lit',
    t:{de:'Literaturrecherche', en:'Literature search', es:'Búsqueda de literatura'},
    why:{de:'Jetzt suchst du gezielt und ausführlich. Ziel ist eine solide Grundlage aus wissenschaftlichen Quellen für Theorie und Methode.', en:'Now you search in a focused, thorough way. The goal is a solid base of scholarly sources for theory and method.', es:'Ahora buscas de forma dirigida y a fondo. El objetivo es una base sólida de fuentes científicas para teoría y método.'},
    tips:{de:['Such mit deiner Forschungsfrage und mit den Fachbegriffen aus der Grundrecherche.','Nutze die Literaturverzeichnisse guter Papers (Schneeballsystem).','Speichere passende Quellen mit „Zu meiner Liste“. Sie landen in deinem Literaturverzeichnis.'],
          en:['Search with your research question and the terms from your background search.','Use the reference lists of good papers (snowballing).','Save fitting sources with “Add to my list”. They go into your bibliography.'],
          es:['Busca con tu pregunta y con los términos de la búsqueda básica.','Usa la bibliografía de buenos papers (bola de nieve).','Guarda las fuentes útiles con «Añadir a mi lista». Van a tu bibliografía.']}},
  {id:'design', ph:2, at:.46, tool:'design',
    t:{de:'Forschungsdesign wählen', en:'Choose a research design', es:'Elegir el diseño de investigación'},
    why:{de:'Das Forschungsdesign legt fest, wie du deine Frage beantwortest: mit welcher Methode, welchen Daten und welchem Vorgehen.', en:'The research design sets out how you answer your question: which method, which data and which procedure.', es:'El diseño de investigación define cómo respondes tu pregunta: con qué método, qué datos y qué procedimiento.'},
    tips:{de:['Die Methode folgt aus der Frage, nicht umgekehrt.','Plane realistisch: Zugang zu Teilnehmenden, Zeit für die Auswertung.','Begründe deine Wahl in der Arbeit mit Methodenliteratur.'],
          en:['The method follows from the question, not the other way round.','Plan realistically: access to participants, time for analysis.','Justify your choice in the thesis with methods literature.'],
          es:['El método se deriva de la pregunta, no al revés.','Planifica con realismo: acceso a participantes, tiempo de análisis.','Justifica tu elección con literatura metodológica.']}},
  {id:'theory', ph:2, at:.60, tool:'litlink',
    t:{de:'Theorieteil schreiben', en:'Write the theory chapter', es:'Escribir el marco teórico'},
    why:{de:'Im Theorieteil erklärst du die wichtigsten Begriffe, Theorien und den Forschungsstand. Er ist die Grundlage für deine eigene Untersuchung.', en:'The theory chapter explains key terms, theories and the state of research. It is the basis for your own study.', es:'En el marco teórico explicas los conceptos clave, las teorías y el estado de la cuestión. Es la base de tu propio estudio.'},
    tips:{de:['Ordne nach Themen, nicht nach Quellen.','Schreib nur, was du für deine Frage brauchst.','Belege jede Aussage, die nicht von dir stammt.'],
          en:['Organise by themes, not by sources.','Only write what you need for your question.','Cite every statement that is not your own.'],
          es:['Ordena por temas, no por fuentes.','Escribe solo lo que necesitas para tu pregunta.','Cita cada afirmación que no sea tuya.']},
    cl:{de:['Zentrale Begriffe definiert','Passende Theorien oder Modelle vorgestellt','Forschungsstand zusammengefasst','Forschungslücke oder Hypothesen abgeleitet','Alle Aussagen mit Quellen belegt'],
        en:['Defined key terms','Presented fitting theories or models','Summarised the state of research','Derived the research gap or hypotheses','Backed every statement with sources'],
        es:['Conceptos clave definidos','Teorías o modelos adecuados presentados','Estado de la cuestión resumido','Hueco de investigación o hipótesis derivados','Todas las afirmaciones respaldadas con fuentes']}},
  {id:'empirics', ph:2, at:.75, tool:'methodnote',
    t:{de:'Daten erheben und auswerten', en:'Collect and analyse data', es:'Recoger y analizar datos'},
    why:{de:'Hier führst du deine Untersuchung durch: Instrument vorbereiten, testen, Daten erheben und auswerten.', en:'This is where you carry out your study: prepare the instrument, test it, collect and analyse the data.', es:'Aquí realizas tu estudio: preparar el instrumento, probarlo, recoger y analizar los datos.'},
    tips:{de:['Mach immer einen Pretest mit 2–3 Personen.','Dokumentiere jeden Schritt. Das brauchst du für den Methodenteil.','Plane für die Auswertung mehr Zeit ein, als du denkst.'],
          en:['Always run a pretest with 2–3 people.','Document every step. You need it for the method chapter.','Plan more time for analysis than you think.'],
          es:['Haz siempre una prueba piloto con 2–3 personas.','Documenta cada paso. Lo necesitarás para el capítulo de método.','Reserva para el análisis más tiempo del que crees.']},
    cl:{de:['Instrument erstellt (z. B. Fragebogen oder Interviewleitfaden)','Pretest gemacht und angepasst','Daten erhoben','Daten aufbereitet','Ausgewertet und Ergebnisse festgehalten'],
        en:['Created the instrument (e.g. questionnaire or interview guide)','Ran a pretest and adjusted','Collected the data','Prepared the data','Analysed and recorded the results'],
        es:['Instrumento creado (p. ej. cuestionario o guion de entrevista)','Prueba piloto hecha y ajustada','Datos recogidos','Datos preparados','Analizado y resultados anotados']},
    alt:{t:{de:'Literatur systematisch auswerten', en:'Analyse the literature systematically', es:'Analizar la literatura de forma sistemática'},
         cl:{de:['Suchstrategie und Auswahlkriterien festgelegt','Quellen gesucht und ausgewählt','Quellen in einer Tabelle ausgewertet','Ergebnisse nach Themen zusammengefasst'],
             en:['Defined search strategy and selection criteria','Searched and selected sources','Analysed sources in a table','Summarised results by theme'],
             es:['Estrategia de búsqueda y criterios definidos','Fuentes buscadas y seleccionadas','Fuentes analizadas en una tabla','Resultados resumidos por temas']}}},
  {id:'draft', ph:2, at:.88, tool:'draft',
    t:{de:'Rohfassung schreiben', en:'Write the first draft', es:'Escribir el borrador'},
    why:{de:'Schreib zuerst eine vollständige Rohfassung. Perfekt wird sie erst in der Korrektur.', en:'Write a complete first draft first. It only becomes perfect during revision.', es:'Escribe primero un borrador completo. Se perfecciona en la revisión.'},
    tips:{de:['Schreib jeden Tag ein Stück, auch wenn es wenig ist.','Beginne mit dem Kapitel, das dir am leichtesten fällt, oft dem Methodenteil.','Einleitung und Fazit schreibst du am besten zum Schluss.'],
          en:['Write a bit every day, even if it is little.','Start with the easiest chapter, often the method chapter.','Write the introduction and conclusion last.'],
          es:['Escribe un poco cada día, aunque sea poco.','Empieza por el capítulo más fácil, a menudo el de método.','La introducción y la conclusión, mejor al final.']}},
  {id:'review', ph:3, at:.95,
    t:{de:'Inhalt und Form prüfen', en:'Check content and form', es:'Revisar contenido y forma'},
    why:{de:'Mit etwas Abstand findest du Lücken im roten Faden und formale Fehler. Plane dafür etwa drei Wochen ein.', en:'With some distance you find gaps in the common thread and formal errors. Plan about three weeks for this.', es:'Con algo de distancia encuentras huecos en el hilo conductor y errores formales. Reserva unas tres semanas.'},
    tips:{de:['Lass die Arbeit ein paar Tage liegen, bevor du korrigierst.','Lies einmal nur auf Inhalt, einmal nur auf Form.','Bitte jemanden aus deinem Umfeld ums Gegenlesen.'],
          en:['Let the thesis rest for a few days before revising.','Read once for content only, once for form only.','Ask someone you know to proofread.'],
          es:['Deja reposar el trabajo unos días antes de corregir.','Lee una vez solo el contenido y otra solo la forma.','Pide a alguien de tu entorno que lo revise.']},
    cl:{de:['Forschungsfrage im Fazit klar beantwortet','Einleitung und Fazit passen zusammen','Roter Faden: jedes Kapitel führt zum nächsten','Zitierweise einheitlich (z. B. APA)','Jede zitierte Quelle steht im Literaturverzeichnis und umgekehrt','Abbildungen und Tabellen nummeriert und beschriftet','Formvorgaben eingehalten (Ränder, Schrift, Zeilenabstand)','Rechtschreibung und Grammatik geprüft','Von einer anderen Person gegengelesen','Eigenständigkeitserklärung eingefügt'],
        en:['Research question clearly answered in the conclusion','Introduction and conclusion match','Common thread: each chapter leads to the next','Consistent citation style (e.g. APA)','Every cited source is in the bibliography and vice versa','Figures and tables numbered and captioned','Format rules followed (margins, font, line spacing)','Spelling and grammar checked','Proofread by another person','Declaration of authorship included'],
        es:['Pregunta respondida claramente en la conclusión','Introducción y conclusión encajan','Hilo conductor: cada capítulo lleva al siguiente','Estilo de citas uniforme (p. ej. APA)','Cada fuente citada está en la bibliografía y al revés','Figuras y tablas numeradas y con título','Normas de formato cumplidas (márgenes, letra, interlineado)','Ortografía y gramática revisadas','Revisado por otra persona','Declaración de autoría incluida']}},
  {id:'sources', ph:3, at:.96, tool:'sources',
    t:{de:'Literaturangaben prüfen', en:'Check your references', es:'Comprobar las referencias'},
    why:{de:'Falsche oder nicht existierende Literaturangaben fallen in der Bewertung schnell auf. Prüf dein Verzeichnis, bevor du abgibst.', en:'Wrong or non-existent references are noticed quickly when grading. Check your bibliography before you submit.', es:'Las referencias erróneas o inexistentes se notan rápido al evaluar. Comprueba tu bibliografía antes de entregar.'},
    tips:{de:['Kopier dein Literaturverzeichnis aus deinem Dokument, eine Angabe pro Zeile.','PaperScout sucht jede Angabe und zeigt, ob es sie wirklich gibt.','Korrigiere Tippfehler in Titeln, Jahren und DOIs.'],
          en:['Copy the bibliography from your document, one reference per line.','PaperScout looks up every reference and shows whether it really exists.','Fix typos in titles, years and DOIs.'],
          es:['Copia la bibliografía de tu documento, una referencia por línea.','PaperScout busca cada referencia y muestra si existe de verdad.','Corrige erratas en títulos, años y DOI.']}},
  {id:'print', ph:3, at:.98,
    t:{de:'Drucken und binden', en:'Print and bind', es:'Imprimir y encuadernar'},
    why:{de:'Copyshops sind kurz vor Abgabefristen voll. Plane das etwa eine Woche vorher ein.', en:'Print shops are busy right before deadlines. Plan this about a week ahead.', es:'Las copisterías se llenan justo antes de los plazos. Planifícalo una semana antes.'},
    tips:{de:['Prüf vorher, ob überhaupt gedruckt abgegeben werden muss.','Kontrolliere das PDF Seite für Seite, besonders Abbildungen und Seitenzahlen.'],
          en:['Check first whether a printed copy is required at all.','Check the PDF page by page, especially figures and page numbers.'],
          es:['Comprueba antes si hace falta entregar en papel.','Revisa el PDF página a página, sobre todo figuras y números de página.']},
    cl:{de:['Anzahl der Exemplare und Bindung laut Prüfungsordnung geklärt','Finales PDF erstellt und vollständig durchgesehen','Termin im Copyshop reserviert','Gedruckte Exemplare kontrolliert'],
        en:['Number of copies and binding clarified per regulations','Final PDF created and fully checked','Booked a slot at the print shop','Checked the printed copies'],
        es:['Número de ejemplares y encuadernación aclarados según la normativa','PDF final creado y revisado entero','Cita en la copistería reservada','Ejemplares impresos revisados']}},
  {id:'submit', ph:3, at:1,
    t:{de:'Abgeben', en:'Submit', es:'Entregar'},
    why:{de:'Geschafft! Halte dich genau an die Vorgaben, wie und wo abgegeben wird.', en:'You made it! Follow the rules on how and where to submit exactly.', es:'¡Lo lograste! Sigue al pie de la letra cómo y dónde se entrega.'},
    tips:{de:['Gib nicht erst in letzter Minute ab. Technik und Öffnungszeiten können überraschen.','Heb die Abgabebestätigung gut auf.'],
          en:['Don’t submit at the last minute. Technology and opening hours can surprise you.','Keep the submission confirmation safe.'],
          es:['No entregues en el último minuto. La tecnología y los horarios pueden sorprender.','Guarda bien el justificante de entrega.']},
    cl:{de:['Gedruckte Exemplare abgegeben (falls verlangt)','Digitale Fassung hochgeladen (falls verlangt)','Abgabebestätigung erhalten','Sicherungskopie aller Dateien gemacht'],
        en:['Handed in printed copies (if required)','Uploaded the digital version (if required)','Received the submission confirmation','Made a backup of all files'],
        es:['Ejemplares impresos entregados (si se piden)','Versión digital subida (si se pide)','Justificante de entrega recibido','Copia de seguridad de todos los archivos']}},
  {id:'defense', ph:3, at:null, opt:true,
    t:{de:'Verteidigung vorbereiten', en:'Prepare the defence', es:'Preparar la defensa'},
    why:{de:'Viele Studiengänge verlangen ein Kolloquium. Dort stellst du deine Arbeit kurz vor und beantwortest Fragen.', en:'Many programmes require an oral defence. You present your thesis briefly and answer questions.', es:'Muchas carreras exigen una defensa oral. Presentas tu trabajo brevemente y respondes preguntas.'},
    tips:{de:['Konzentrier dich auf Frage, Vorgehen, Ergebnisse und Grenzen.','Übe laut und mit Uhr.'],
          en:['Focus on question, approach, results and limitations.','Practise out loud with a timer.'],
          es:['Céntrate en pregunta, método, resultados y limitaciones.','Ensaya en voz alta y con reloj.']},
    cl:{de:['Präsentation erstellt (meist 10–20 Minuten)','Kernergebnisse und Grenzen der Arbeit klar benannt','Mögliche Fragen gesammelt und Antworten überlegt','Probelauf mit Zeitmessung gemacht'],
        en:['Created the presentation (usually 10–20 minutes)','Clearly stated key results and limitations','Collected likely questions and prepared answers','Did a timed rehearsal'],
        es:['Presentación creada (normalmente 10–20 minutos)','Resultados clave y limitaciones bien explicados','Posibles preguntas reunidas y respuestas pensadas','Ensayo cronometrado hecho']}}
];

/* ---------- Werkzeug-Inhalte ---------- */
const METHODS = [
  {id:'review', t:{de:'Literaturarbeit', en:'Literature review', es:'Revisión de literatura'}, s:{de:'Vorhandene Studien systematisch auswerten', en:'Systematically analyse existing studies', es:'Analizar estudios existentes de forma sistemática'},
    d:{de:'Passt, wenn es schon viele Studien gibt und du sie ordnen, vergleichen oder zusammenfassen willst. Wichtig sind eine klare Suchstrategie und feste Auswahlkriterien.', en:'Fits when many studies exist and you want to organise, compare or summarise them. A clear search strategy and fixed selection criteria are key.', es:'Encaja si ya hay muchos estudios y quieres ordenarlos, compararlos o resumirlos. Son clave una estrategia de búsqueda clara y criterios de selección fijos.'}},
  {id:'qual', t:{de:'Interviews (qualitativ)', en:'Interviews (qualitative)', es:'Entrevistas (cualitativo)'}, s:{de:'Tiefe Einblicke von wenigen Personen', en:'Deep insights from a few people', es:'Visión profunda de pocas personas'},
    d:{de:'Passt für Wie- und Warum-Fragen, wenn du Erfahrungen oder Gründe verstehen willst. Typisch sind 6–15 Interviews mit Leitfaden, ausgewertet z. B. mit qualitativer Inhaltsanalyse.', en:'Fits How and Why questions when you want to understand experiences or reasons. Typically 6–15 guided interviews, analysed e.g. with qualitative content analysis.', es:'Encaja con preguntas de Cómo y Por qué, para entender experiencias o motivos. Suelen ser 6–15 entrevistas con guion, analizadas p. ej. con análisis de contenido cualitativo.'}},
  {id:'survey', t:{de:'Umfrage (quantitativ)', en:'Survey (quantitative)', es:'Encuesta (cuantitativo)'}, s:{de:'Zusammenhänge bei vielen Personen messen', en:'Measure relationships across many people', es:'Medir relaciones en muchas personas'},
    d:{de:'Passt, wenn du Zusammenhänge oder Unterschiede messen willst. Typisch ist ein Fragebogen mit geprüften Skalen, oft mit 100 oder mehr Antworten und statistischer Auswertung.', en:'Fits when you want to measure relationships or differences. Typically a questionnaire with validated scales, often 100+ responses and statistical analysis.', es:'Encaja si quieres medir relaciones o diferencias. Suele ser un cuestionario con escalas validadas, a menudo con 100 o más respuestas y análisis estadístico.'}},
  {id:'exp', t:{de:'Experiment', en:'Experiment', es:'Experimento'}, s:{de:'Ursache und Wirkung testen', en:'Test cause and effect', es:'Probar causa y efecto'},
    d:{de:'Passt, wenn du eine Wirkung ursächlich prüfen willst. Du vergleichst Gruppen, die sich nur in einem Merkmal unterscheiden. Aufwendig, aber sehr aussagekräftig.', en:'Fits when you want to test an effect causally. You compare groups that differ in only one feature. Demanding, but very conclusive.', es:'Encaja si quieres comprobar un efecto de forma causal. Comparas grupos que solo difieren en una característica. Exigente, pero muy concluyente.'}},
  {id:'case', t:{de:'Fallstudie', en:'Case study', es:'Estudio de caso'}, s:{de:'Einen oder wenige Fälle genau untersuchen', en:'Examine one or a few cases in depth', es:'Examinar uno o pocos casos a fondo'},
    d:{de:'Passt, wenn du ein Unternehmen, Projekt oder Ereignis im Detail verstehen willst. Kombiniert oft Dokumente, Interviews und Kennzahlen.', en:'Fits when you want to understand a company, project or event in detail. Often combines documents, interviews and figures.', es:'Encaja si quieres entender una empresa, proyecto o suceso en detalle. Suele combinar documentos, entrevistas y cifras.'}},
  {id:'data', t:{de:'Sekundärdaten', en:'Secondary data', es:'Datos secundarios'}, s:{de:'Vorhandene Daten neu auswerten', en:'Re-analyse existing data', es:'Reanalizar datos existentes'},
    d:{de:'Passt, wenn es passende Daten schon gibt, z. B. Statistiken, Geschäftsberichte oder öffentliche Datensätze. Du sparst die Erhebung, bist aber an die Daten gebunden.', en:'Fits when suitable data already exist, e.g. statistics, annual reports or public datasets. You skip data collection but depend on the data.', es:'Encaja si ya existen datos adecuados, p. ej. estadísticas, informes anuales o bases públicas. Te ahorras la recogida, pero dependes de los datos.'}}
];
const OUTLINES = {
  emp:{t:{de:'Empirische Arbeit', en:'Empirical thesis', es:'Trabajo empírico'}, ch:[
    [{de:'Einleitung', en:'Introduction', es:'Introducción'},10], [{de:'Theoretische Grundlagen', en:'Theoretical background', es:'Marco teórico'},25],
    [{de:'Forschungsstand und Hypothesen', en:'State of research and hypotheses', es:'Estado de la cuestión e hipótesis'},10], [{de:'Methode', en:'Method', es:'Método'},15],
    [{de:'Ergebnisse', en:'Results', es:'Resultados'},20], [{de:'Diskussion', en:'Discussion', es:'Discusión'},15], [{de:'Fazit', en:'Conclusion', es:'Conclusión'},5]]},
  lit:{t:{de:'Literaturarbeit', en:'Literature review', es:'Revisión de literatura'}, ch:[
    [{de:'Einleitung', en:'Introduction', es:'Introducción'},10], [{de:'Begriffe und Grundlagen', en:'Key terms and background', es:'Conceptos y fundamentos'},20],
    [{de:'Vorgehen der Literaturauswahl', en:'Literature selection approach', es:'Procedimiento de selección'},10], [{de:'Ergebnisse der Literaturanalyse', en:'Findings of the literature analysis', es:'Resultados del análisis'},35],
    [{de:'Diskussion', en:'Discussion', es:'Discusión'},15], [{de:'Fazit', en:'Conclusion', es:'Conclusión'},10]]},
  theo:{t:{de:'Theoretische Arbeit', en:'Theoretical thesis', es:'Trabajo teórico'}, ch:[
    [{de:'Einleitung', en:'Introduction', es:'Introducción'},10], [{de:'Begriffe und Grundlagen', en:'Key terms and background', es:'Conceptos y fundamentos'},20],
    [{de:'Hauptteil: Analyse', en:'Main part: analysis', es:'Parte principal: análisis'},45], [{de:'Diskussion', en:'Discussion', es:'Discusión'},15], [{de:'Fazit', en:'Conclusion', es:'Conclusión'},10]]}
};
const STAGES = [
  {t:{de:'Ich fange gerade an', en:'I’m just starting', es:'Estoy empezando'}, done:[]},
  {t:{de:'Ich habe schon ein Thema', en:'I already have a topic', es:'Ya tengo tema'}, done:['topic','basic']},
  {t:{de:'Thema, Betreuung und Anmeldung stehen', en:'Topic, supervisor and registration are done', es:'Tema, tutor e inscripción listos'}, done:['topic','basic','title','question','sup','outline','register']},
  {t:{de:'Ich schreibe schon', en:'I’m already writing', es:'Ya estoy escribiendo'}, done:['topic','basic','title','question','sup','outline','register','lit','design','theory']}
];
const Q_TPL = {
  de:{z:['Wie beeinflusst {x} {y} bei {z}?','Inwiefern hängt {y} bei {z} mit {x} zusammen?','Welche Faktoren von {x} wirken sich auf {y} bei {z} aus?'],
      n:['Wie beeinflusst {x} {y}?','Inwiefern hängt {y} mit {x} zusammen?','Welche Faktoren von {x} wirken sich auf {y} aus?']},
  en:{z:['How does {x} influence {y} among {z}?','To what extent is {x} related to {y} among {z}?','Which aspects of {x} affect {y} among {z}?'],
      n:['How does {x} influence {y}?','To what extent is {x} related to {y}?','Which aspects of {x} affect {y}?']},
  es:{z:['¿Cómo influye {x} en {y} en {z}?','¿En qué medida se relaciona {x} con {y} en {z}?','¿Qué factores de {x} afectan a {y} en {z}?'],
      n:['¿Cómo influye {x} en {y}?','¿En qué medida se relaciona {x} con {y}?','¿Qué factores de {x} afectan a {y}?']}
};
const MAIL = {
  de:{subj:'Anfrage Betreuung {type}: {topic}', hi:'Guten Tag{name},', intro:'ich studiere {field} und möchte meine {type} im Zeitraum {from} bis {to} schreiben. Mein Thema ist „{topic}“.', intro0:'ich möchte meine {type} im Zeitraum {from} bis {to} schreiben. Mein Thema ist „{topic}“.',
      q:'Meine vorläufige Forschungsfrage lautet: „{q}“', ask:'Ich würde mich sehr freuen, wenn Sie die Betreuung übernehmen. Gern stelle ich Ihnen meine Idee in einem kurzen Gespräch oder in Ihrer Sprechstunde vor.', bye:'Mit freundlichen Grüßen'},
  en:{subj:'Supervision request – {type}: {topic}', hi:'Dear{name},', intro:'I am studying {field} and would like to write my {type} between {from} and {to}. My topic is “{topic}”.', intro0:'I would like to write my {type} between {from} and {to}. My topic is “{topic}”.',
      q:'My preliminary research question is: “{q}”', ask:'I would be very grateful if you could supervise my thesis. I would be happy to present my idea in a short meeting or during your office hours.', bye:'Kind regards'},
  es:{subj:'Solicitud de tutoría – {type}: {topic}', hi:'Buenos días{name}:', intro:'estudio {field} y me gustaría realizar mi {type} entre el {from} y el {to}. Mi tema es «{topic}».', intro0:'me gustaría realizar mi {type} entre el {from} y el {to}. Mi tema es «{topic}».',
      q:'Mi pregunta de investigación provisional es: «{q}»', ask:'Me encantaría que usted dirigiera mi trabajo. Con gusto le presento mi idea en una breve reunión o en su horario de tutorías.', bye:'Un cordial saludo'}
};
const ICO_HOME = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>';
const ICO_BOOK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2"/><path d="M8 7h8"/></svg>';

/* ---------- Speichern ---------- */
const THESIS_KEY = DEMO ? 'ps4demo_thesis' : 'ps5_thesis';
let keepPh = -1;
let thesis = null, curTask = null, sf = null, resetAsk = false, olTpl = null, olConfirm = false, qSugg = [];
function loadThesis(){
  try{ thesis = JSON.parse(localStorage.getItem(THESIS_KEY) || 'null'); }catch(e){ thesis = null; }
  if(thesis){ ['done','notes','checks'].forEach(k=>{ thesis[k] = thesis[k] || {}; }); thesis.ideas = thesis.ideas || []; thesis.outline = thesis.outline || []; }
}
function saveThesis(){ try{ localStorage.setItem(THESIS_KEY, JSON.stringify(thesis)); }catch(e){} }

/* ---------- Datum und Zahlen ---------- */
function dParse(s){ const [y,m,d] = String(s).split('-').map(Number); return new Date(y, m-1, d); }
function dIso(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function today0(){ const d = new Date(); d.setHours(0,0,0,0); return d; }
function addDays(d, n){ return new Date(d.getFullYear(), d.getMonth(), d.getDate()+n); }
function daysBetween(a, b){ return Math.round((b - a) / 864e5); }
function dFmt(d, long){ return d.toLocaleDateString(L, long ? {day:'numeric', month:'long', year:'numeric'} : {day:'numeric', month:'short'}); }
function fmtN(n){ return Number(n||0).toLocaleString(L); }
function pct(a, b){ return b ? Math.max(0, Math.min(100, Math.round(a / b * 100))) : 0; }
function fill(s, vars){ for(const k in vars) s = s.split('{'+k+'}').join(vars[k]); return s; }

/* ---------- Plan berechnen ---------- */
function atDate(f){ const a = dParse(thesis.start), b = dParse(thesis.due); return addDays(a, Math.round(f * daysBetween(a, b))); }
function taskDue(tk){ if(tk.dd!=null) return thesis.defDate ? addDays(dParse(thesis.defDate), -tk.dd) : null; return tk.at==null ? null : atDate(tk.at); }
function useAlt(tk){ return tk.alt && thesis && thesis.method==='review'; }
function taskT(tk){ return tx(useAlt(tk) ? tk.alt.t : tk.t); }
function taskCl(tk){ return useAlt(tk) ? tk.alt.cl : tk.cl; }
function isDone(tk){ return !!thesis.done[tk.id]; }
function progress(){ const l = TASKS.filter(counts), d = l.filter(isDone).length; return {d, n:l.length, pct:pct(d, l.length)}; }
function phaseTasks(i){ return TASKS.filter(x=>x.ph===i); }
function phaseCount(i){ const l = phaseTasks(i).filter(counts); return {d:l.filter(isDone).length, n:l.length}; }
function curPhase(){ const tk = TASKS.find(x=>counts(x) && !isDone(x)); return tk ? tk.ph : -1; }
function phaseState(i){ const c = phaseCount(i); return c.d===c.n ? 'done' : i===curPhase() ? 'now' : ''; }
function dueInfo(tk){
  const d = taskDue(tk);
  if(!d) return {txt:t('due_after'), cls:''};
  if(isDone(tk)) return {txt:t('due_done'), cls:''};
  const n = daysBetween(today0(), d);
  if(n < 0) return {txt: n===-1 ? t('due_late1') : t('due_late',{n:-n}), cls:'late'};
  if(n === 0) return {txt:t('due_today'), cls:'soon'};
  if(n === 1) return {txt:t('due_tom'), cls:'soon'};
  if(n <= 7) return {txt:t('due_in',{n}), cls:'soon'};
  return {txt:t('due_at',{d:dFmt(d)}), cls:''};
}
function typeOf(){ return TYPES[thesis.type] || TYPES.ba; }
function srcGoal(){ return typeOf().src; }
function totalWords(){ return +thesis.words || typeOf().words; }
function chGoal(c){ return Math.round((+c.p||0) / 100 * totalWords() / 50) * 50; }
function wordsWritten(){ return thesis.outline.reduce((a,c)=>a + (+c.w||0), 0); }

/* Alle gespeicherten Quellen aus allen Recherchen (ohne Doppelte) */
function allSaved(){
  const seen = new Set(), out = [];
  projects.forEach(pr=>(pr.watch||[]).forEach(id=>{
    const x = pr.papers.find(p=>p.id===id); if(!x) return;
    const k = x.doi ? 'doi:'+String(x.doi).toLowerCase() : 't:'+normText(x.title);
    if(seen.has(k)) return; seen.add(k); out.push({x, pr});
  }));
  return out;
}

/* ---------- Navigation ---------- */
function goHome(){ if(running) return; show(thesis ? 'home' : 'setup', false); }
function goPhase(i){
  goHome();
  requestAnimationFrame(()=>{ const d = document.getElementById('ph'+i); if(d){ d.open = true; d.scrollIntoView({behavior:'smooth', block:'start'}); } });
}
function openTask(id){ if(!TASKS.some(x=>x.id===id)) return; curTask = id; olConfirm = false; show('task'); }
function openLit(){ show('lit'); }
function openSetup(){ sf = null; resetAsk = false; show('setup'); }
function newSearch(){ if(running) return; newProject(); setMode('search'); qEl.focus(); }
function searchFor(q){ if(running || !q) return; newProject(); setMode('search'); qEl.value = q; startSearch(); }
function checkOwn(){ if(running) return; newProject(); setMode('check'); chkEl.value = ''; chkEl.focus(); }
function topTitleFor(id){
  if(['home','task','lit','setup'].includes(id)) return thesis ? (thesis.title || thesis.topic || t('side_thesis')) : 'PaperScout';
  return current ? titleOf(current) : 'PaperScout';
}
function thesisOnShow(id){
  if(id==='home'){ if(!thesis){ show('setup', false); return; } renderHome(); }
  else if(id==='task') renderTask();
  else if(id==='lit') renderLit();
  else if(id==='setup') renderSetup();
}
function thesisRerender(){
  const a = document.querySelector('.screen.active')?.id;
  if(['home','task','lit','setup'].includes(a)) thesisOnShow(a);
  setTopTitle();
}
// Gemerkte Quellen zählen auch in der Leiste sofort mit
const _toggleWatch = toggleWatch;
toggleWatch = function(id, ev){ _toggleWatch(id, ev); renderThesisNav(); };

/* ---------- Rechte Leiste: Meine Thesis ---------- */
function renderThesisNav(){
  const el = document.getElementById('thesisNav'); if(!el) return;
  const a = document.querySelector('.screen.active')?.id;
  if(!thesis){ el.innerHTML = `<div class="navitem ${a==='setup'?'on':''}" onclick="goHome()"><span class="pn now">+</span><span>${t('nv_setup')}</span></div>`; return; }
  const p = progress(), curPh = (a==='task' && curTask) ? TASKS.find(x=>x.id===curTask).ph : -1;
  el.innerHTML = `<div class="navitem ${a==='home'?'on':''}" onclick="goHome()"><span class="pn">${ICO_HOME}</span><span>${t('nv_home')}</span><span class="nr">${t('h_prog',{p:p.pct})}</span></div>
    <div class="navbar-p"><i style="width:${p.pct}%"></i></div>
    ${PHASES.map((ph,i)=>{ if(!phVis(i)) return ''; const st = phaseState(i), c = phaseCount(i);
      return `<div class="navitem ${curPh===i?'on':''}" onclick="goPhase(${i})"><span class="pn ${st}">${st==='done'?'✓':i+1}</span><div style="min-width:0"><div>${tx(ph.t)}</div><div class="nd">${t('ph_count',{d:c.d,n:c.n})}</div></div></div>`; }).join('')}
    <div class="navitem ${a==='lit'?'on':''}" onclick="openLit()"><span class="pn">${ICO_BOOK}</span><span>${t('nv_lit')}</span><span class="nr">${allSaved().length}</span></div>`;
}

/* ---------- Einrichten / Plan bearbeiten ---------- */
function sfInit(){
  const td = today0();
  sf = thesis ? {type:thesis.type, field:thesis.field||'', topic:thesis.topic||'', start:thesis.start, due:thesis.due, stage:0, dueTouched:true, situation:thesis.situation||'', def:hasDef()}
              : {type:'ba', field:'', topic:'', start:dIso(td), due:dIso(addDays(td, TYPES.ba.weeks*7)), stage:0, dueTouched:false, situation:''};
}
function renderSetup(){
  if(!sf) sfInit();
  const edit = !!thesis, ty = TYPES[sf.type];
  document.getElementById('setupBox').innerHTML = `
    <p class="kick">${t('su_kick')}</p>
    <p class="th-h">${t(edit?'su_h_edit':'su_h')}</p>
    <p class="lead">${t(edit?'su_p_edit':'su_p')}</p>
    <div class="card">
      <div class="fld"><span>${t('su_type')}</span><div class="seg">${Object.keys(TYPES).map(k=>`<button class="${sf.type===k?'on':''}" onclick="sfType('${k}')">${tx(TYPES[k].t)}</button>`).join('')}</div></div>
      <label class="fld"><span>${t('su_field')}</span><input class="th-in" maxlength="80" value="${esc(sf.field)}" placeholder="${esc(t('su_field_ph'))}" oninput="sf.field=this.value"></label>
      <label class="fld"><span>${t('su_topic')}</span><input class="th-in" maxlength="200" value="${esc(sf.topic)}" placeholder="${esc(t('su_topic_ph'))}" oninput="sf.topic=this.value"></label>
      <div class="fld2">
        <label class="fld"><span>${t('su_start')}</span><input class="th-in" type="date" value="${sf.start}" onchange="sfDate('start',this.value)"></label>
        <label class="fld"><span>${t('su_due')}</span><input class="th-in" type="date" value="${sf.due}" onchange="sfDate('due',this.value)"></label>
      </div>
      <p class="hint" style="margin:-6px 0 16px">${t('su_due_hint',{type:tx(ty.tl), w:ty.weeks})}</p>
      ${edit
        ? `<div class="fld"><span>${t('su_def')}</span><div class="seg"><button class="${sf.def?'on':''}" onclick="sf.def=true;renderSetup()">${t('su_def_y')}</button><button class="${sf.def?'':'on'}" onclick="sf.def=false;renderSetup()">${t('su_def_n')}</button></div></div>
          <label class="fld"><span>${t('st_sit_opt')}</span><textarea id="sitIn" class="sit" maxlength="600" placeholder="${esc(t('st_own_ph'))}" oninput="sf.situation=this.value">${esc(sf.situation)}</textarea></label>`
        : `<div class="fld"><span>${t('su_stage')}</span><div class="seg">${STAGES.map((s,i)=>`<button class="${sf.stage===i?'on':''}" onclick="sf.stage=${i};renderSetup()">${tx(s.t)}</button>`).join('')}<button class="pen ${sf.stage==='own'?'on':''}" onclick="sf.stage='own';renderSetup();document.getElementById('sitIn')?.focus()" title="${esc(t('st_own'))}" aria-label="${esc(t('st_own'))}" aria-pressed="${sf.stage==='own'}">${ICO_PEN}</button></div>
          ${sf.stage==='own' ? `<label class="fld" style="margin:12px 0 0"><span>${t('st_own_l')}</span><textarea id="sitIn" class="sit" maxlength="600" placeholder="${esc(t('st_own_ph'))}" oninput="sf.situation=this.value">${esc(sf.situation)}</textarea></label><p class="hint" style="margin:6px 0 0">${t('st_own_hint')}</p>` : ''}</div>`}
      <button class="btn primary" onclick="sfSave()">${t(edit?'su_save':'su_go')}</button>
    </div>
    ${edit
      ? (resetAsk
        ? `<div class="card soft"><p style="margin:0 0 10px;font-size:14px">${t('su_reset_q')}</p><div class="btnrow" style="margin:0"><button class="sbtn" onclick="resetAsk=false;renderSetup()">${t('arch_cancel')}</button><button class="sbtn" style="background:var(--bad);border-color:var(--bad);color:var(--inv)" onclick="resetThesis()">${t('su_reset_yes')}</button></div></div>`
        : `<button class="danger-l" onclick="resetAsk=true;renderSetup()">${t('su_reset')}</button>`)
      : `<p style="text-align:center;margin:8px 0"><button class="linkbtn" style="font-size:14px" onclick="newSearch()">${t('su_only')}</button></p>`}`;
}
function sfType(k){ sf.type = k; if(!sf.dueTouched && sf.start) sf.due = dIso(addDays(dParse(sf.start), TYPES[k].weeks*7)); renderSetup(); }
function sfDate(k, v){
  sf[k] = v;
  if(k==='due') sf.dueTouched = true;
  if(k==='start' && v && !sf.dueTouched) sf.due = dIso(addDays(dParse(v), TYPES[sf.type].weeks*7));
  renderSetup();
}
function sfSave(){
  if(!sf.start || !sf.due || dParse(sf.due) <= dParse(sf.start)){ toast(t('su_err_dates')); return; }
  const isNew = !thesis;
  if(isNew){
    thesis = {v:1, created:Date.now(), done:{}, notes:{}, checks:{}, ideas:[], outline:[]};
    (STAGES[sf.stage]?.done || []).forEach(id=>{ thesis.done[id] = true; });
  }
  if(!isNew || sf.stage==='own') thesis.situation = (sf.situation||'').trim();
  if(!isNew && sf.def != null) thesis.defense = !!sf.def;
  thesis.type = sf.type; thesis.field = sf.field.trim(); thesis.start = sf.start; thesis.due = sf.due;
  const tp = sf.topic.replace(/\s+/g,' ').trim();
  thesis.topic = tp;
  if(tp && !thesis.ideas.some(o=>o.t===tp)) thesis.ideas.push({t:tp});
  saveThesis(); sf = null;
  toast(t(isNew ? 't_plan' : 't_saved'));
  show('home', false);
}
function resetThesis(){
  thesis = null; sf = null; resetAsk = false;
  try{ localStorage.removeItem(THESIS_KEY); }catch(e){}
  toast(t('t_reset'));
  show('setup', false);
}

/* ---------- Übersicht ---------- */
function renderHome(){
  const p = progress(), ty = typeOf(), td = today0(), a = dParse(thesis.start), b = dParse(thesis.due), left = daysBetween(td, b);
  const cd = left < 0 ? `<p class="cd late">${t('h_over',{d:dFmt(b,true)})} <button class="linkbtn" onclick="openSetup()">${t('h_edit')} ›</button></p>`
    : `<p class="cd">${td < a ? t('h_before',{d:dFmt(a,true), e:dFmt(b,true)}) : left===0 ? t('h_today') : t(left===1?'h_day1':'h_days',{n:left, d:dFmt(b,true)})}</p>`;
  const span = daysBetween(a, b) || 1, pos = daysBetween(a, td) / span;
  const marker = pos >= 0 && pos <= 1 ? `<div class="today ${pos<.08?'l':pos>.92?'r':''}" style="left:calc(${(pos*100).toFixed(2)}% - 1px)"><span>${t('h_todayl')}</span></div>` : '';
  const timeline = `<div class="tlwrap"><div class="tl">${PHASES.filter(ph=>ph.f).map((ph,i)=>{ const st = phaseState(i);
      return `<button class="sp ${st}${i===3?' buf':''}" style="flex:${((ph.f[1]-ph.f[0])*100).toFixed(1)} 1 0" onclick="goPhase(${i})" title="${esc(tx(ph.t))}">${st==='done'?'✓ ':''}${esc(tx(ph.s))}</button>`; }).join('')}${marker}${regMarker(a, span)}</div>
    <div class="tldates"><button class="tldb" onclick="editDates('start')" title="${esc(t('ms_edit'))}">${t('su_start')} ${dFmt(a)}</button><button class="tldb" onclick="editDates('due')" title="${esc(t('ms_edit'))}">${t('su_due')} ${dFmt(b)}</button></div>
    <div class="mslist"><button class="msi" onclick="openTask('register')"><i class="msd"></i>${thesis.regDate ? t('ms_reg',{d:dFmt(dParse(thesis.regDate))}) : t('ms_reg_open')}</button><button class="msi" onclick="goPhase(3)"><i class="msb"></i>${t('ms_buf',{d:dFmt(atDate(PHASES[3].f[0]))})}</button>${hasDef() ? `<button class="msi" onclick="goPhase(4)"><i class="msf"></i>${thesis.defDate ? t('ms_def',{d:dFmt(dParse(thesis.defDate))}) : t('ms_def_open')}</button>` : ''}</div></div>`;
  const title = thesis.title || thesis.topic;
  const cp = curPhase();
  const next = TASKS.filter(x=>counts(x) && !isDone(x)).slice(0, 3);
  const nowBlock = (cp < 0 ? `<div class="card soft"><p style="margin:0;font-weight:600">${t('h_alldone')}</p></div>` : nextCard(next[0], cp))
    + homeSearch() + (cp >= 0 && next.length > 1 ? `<h2>${t('nx_after')}</h2><div class="card" style="padding:4px 8px">${next.slice(1).map(taskRow).join('')}</div>` : '');
  const saved = allSaved().length, ww = wordsWritten();
  const tiles = `<div class="tiles">
      <button class="tile" onclick="openLit()"><div class="tv">${saved} <small>/ ${srcGoal()}</small></div><div class="tlb">${t('tl_src')}</div></button>
      <button class="tile" onclick="openTask('question')">${thesis.question ? `<div class="tv" style="color:var(--good-ink)">✓ ${t('tl_q_set')}</div>` : `<div class="tv miss">${t('tl_q_miss')}</div>`}<div class="tlb">${t('tl_q')}</div></button>
      <button class="tile" onclick="openTask('draft')"><div class="tv">${fmtN(ww)} <small>/ ${fmtN(totalWords())}</small></div><div class="tlb">${t('tl_w')}</div></button>
    </div>`;
  const phases = PHASES.map((ph,i)=>{ if(!phVis(i)) return ''; const st = phaseState(i), c = phaseCount(i);
    const when = ph.f ? dFmt(atDate(ph.f[0])) + ' – ' + dFmt(atDate(ph.f[1])) : (thesis.defDate ? dFmt(dParse(thesis.defDate)) : t('df_ph_open'));
    return `<details class="ph" id="ph${i}" ${i===cp||i===keepPh?'open':''}><summary><span class="pn ${st}">${st==='done'?'✓':i+1}</span>
      <div style="min-width:0"><div class="ph-t">${tx(ph.t)}</div><div class="ph-d">${tx(ph.d)}</div></div>
      <div class="ph-c">${t('ph_count',{d:c.d,n:c.n})}<br>${when}</div><span class="car">▾</span></summary>
      <div class="ph-body">${i===0 ? phDatesBox() : ''}${phaseTasks(i).map(taskRow).join('')}</div></details>`; }).join('');
  document.getElementById('homeBox').innerHTML = `${demoBanner()}
    <div class="hero">
      <p class="ty">${esc(tx(ty.t))}${thesis.field ? ' · '+esc(thesis.field) : ''}</p>
      <p class="tt ${title?'':'ph'}">${title ? esc(title) : t('h_notopic')}</p>
      ${cd}
      ${thesis.situation ? `<button class="sitline" onclick="openSetup()" title="${esc(t('h_edit'))}">${ICO_PEN}<span><b>${t('st_sit')}:</b> ${esc(thesis.situation)}</span></button>` : ''}
      <div class="pbar"><i style="width:${p.pct}%"></i></div>
      <div class="pmeta"><span>${t('h_prog',{p:p.pct})}</span><span>${t('h_prog_n',{d:p.d, n:p.n})}</span></div>
      ${timeline}
    </div>
    ${nowBlock}
    ${tiles}
    <h2>${t('h_phases')}</h2>
    ${phases}
    <div class="btnrow"><button class="sbtn" onclick="openSetup()">${t('h_edit')}</button><button class="sbtn" onclick="openLit()">${t('nv_lit')}</button><button class="sbtn" onclick="newSearch()">${t('lt_new')}</button></div>
    <details class="howd"><summary>${t('h_missing_sum')}</summary><div class="card soft" style="margin-top:8px"><div class="note-miss">${t('h_missing')}</div></div></details>`;
}
/* Großer nächster Schritt: Knopf startet direkt die passende Aktion */
function nextAction(tk){
  if(tk.id==='lit') return {l:t('nx_search'), f:"nextGo('lit')"};
  if(tk.id==='basic' && (thesis.topic || thesis.title)) return {l:t('nx_basic'), f:"nextGo('basic')"};
  if(tk.id==='sources') return {l:t('lt_open'), f:'openLit()'};
  return {l:t('nx_open'), f:`openTask('${tk.id}')`};
}
function nextGo(k){
  if(k==='lit'){ if(thesis.question) searchFor(thesis.question); else newSearch(); }
  else if(k==='basic') searchFor(thesis.topic || thesis.title);
}
function nextCard(tk, cp){
  if(!tk) return '';
  const di = dueInfo(tk), a = nextAction(tk);
  const why = tx(useAlt(tk) && tk.alt.why ? tk.alt.why : tk.why) || '';
  const sub = (tk.id==='lit' || tk.id==='sources') ? t('nx_src',{n:allSaved().length, g:srcGoal()}) : (why.match(/^.*?[.!?](\s|$)/) || [why])[0].trim();
  return `<div class="nxcard ${di.cls}">
    <p class="nxl">${t('nx_l')} · ${t('h_now_p',{n:cp+1, p:esc(tx(PHASES[cp].t))})}${di.txt ? ` · <span class="tdue ${di.cls}">${di.txt}</span>` : ''}</p>
    <div class="nxrow"><button class="tck" onclick="toggleTask('${tk.id}',event)" aria-pressed="false" aria-label="${esc(t('tk_done'))}"></button>
      <div class="nxm"><p class="nxt" onclick="openTask('${tk.id}')">${esc(taskT(tk))}</p><p class="nxs">${esc(sub)}</p></div></div>
    <div class="nxb"><button class="btn primary" onclick="${a.f}">${a.l}</button>${a.f.startsWith('openTask') ? '' : `<button class="linkbtn" onclick="openTask('${tk.id}')">${t('nx_open')} ›</button>`}</div>
  </div>`;
}
/* Suchfeld auf der Übersicht, vorbelegt mit der Forschungsfrage */
function homeSearch(){
  const q = thesis.question || thesis.title || thesis.topic || '';
  return `<div class="hsbox"><p class="hsl">${t('hs_l')}</p>
    <form class="hsrow" onsubmit="event.preventDefault();homeSearchGo()"><input id="hsIn" class="th-in" maxlength="300" value="${esc(q)}" placeholder="${esc(t('hs_ph'))}" aria-label="${esc(t('hs_l'))}"><button class="btn primary" type="submit">${t('hs_go')}</button></form>
    <div class="hschips">${thesis.question ? `<button class="sbtn" onclick="document.getElementById('hsIn').value=thesis.question;homeSearchGo()">${t('hs_q')}</button>` : ''}<button class="sbtn" onclick="checkOwn()">${t('hs_own')}</button><button class="sbtn" onclick="openLit()">${t('nv_lit')} · ${allSaved().length}</button></div></div>`;
}
function homeSearchGo(){
  const q = (document.getElementById('hsIn')?.value || '').replace(/\s+/g,' ').trim();
  if(q) searchFor(q); else newSearch();
}
/* Zeitleiste: Anmeldung als Raute auf dem Balken, Daten direkt ändern */
function regMarker(a, span){
  if(!thesis.regDate) return '';
  const p = daysBetween(a, dParse(thesis.regDate)) / span;
  if(!(p >= 0 && p <= 1)) return '';
  return `<i class="msd on" style="left:${(p*100).toFixed(2)}%" title="${esc(t('ms_reg',{d:dFmt(dParse(thesis.regDate))}))}"></i>`;
}
function editDates(k){
  goPhase(0);
  setTimeout(()=>{ const i = document.querySelectorAll('#ph0 input[type=date]')[k==='due'?1:0]; if(i) i.focus({preventScroll:true}); }, 450);
}
function phDatesBox(){
  return `<div style="padding:12px 8px 4px;border-bottom:1px solid var(--line)">
    <p style="margin:0 0 8px;font-size:14px;font-weight:600">${t('ph_dates')}</p>
    <div class="fld2">
      <label class="fld" style="margin:0"><span>${t('su_start')}</span><input class="th-in" type="date" value="${thesis.start}" onchange="phDate('start',this.value)"></label>
      <label class="fld" style="margin:0"><span>${t('su_due')}</span><input class="th-in" type="date" value="${thesis.due}" onchange="phDate('due',this.value)"></label>
    </div>
    <p class="hint" style="margin:8px 0 6px">${t('ph_dates_hint')}</p></div>`;
}
function phDate(k, v){
  const st = k==='start' ? v : thesis.start, du = k==='due' ? v : thesis.due;
  keepPh = 0;
  if(!v || dParse(du) <= dParse(st)){ toast(t('su_err_dates')); renderHome(); keepPh = -1; return; }
  if(thesis[k] !== v){ thesis[k] = v; saveThesis(); toast(t('t_dates')); }
  renderHome(); renderThesisNav(); keepPh = -1;
}
function taskRow(tk){
  const d = isDone(tk), di = dueInfo(tk);
  return `<div class="trow ${d?'done':''}" onclick="openTask('${tk.id}')">
    <button class="tck ${d?'on':''}" onclick="toggleTask('${tk.id}',event)" aria-pressed="${d}" aria-label="${esc(t('tk_done'))}">${d?'✓':''}</button>
    <div class="tn">${esc(taskT(tk))}${tk.opt?`<span class="opt">${t('opt')}</span>`:''}</div>
    <div class="tdue ${di.cls}">${di.txt}</div><span class="arrow">›</span></div>`;
}
function toggleTask(id, ev){
  if(ev) ev.stopPropagation();
  const v = !thesis.done[id];
  if(v) thesis.done[id] = true; else delete thesis.done[id];
  saveThesis(); if(v) stepSpark(ev);
  thesisRerender(); renderThesisNav();
}
function setNote(id, v){ thesis.notes[id] = v; saveThesis(); }

/* ---------- Aufgabe ---------- */
function renderTask(){
  const tk = TASKS.find(x=>x.id===curTask); if(!tk || !thesis) return;
  const vis = TASKS.filter(x=>x.ph!==4 || hasDef()), i = vis.indexOf(tk), ph = PHASES[tk.ph], d = isDone(tk), di = dueInfo(tk), prev = vis[i-1], next = vis[i+1];
  const tool = TOOLS[tk.tool] ? TOOLS[tk.tool](tk) : '';
  document.getElementById('taskBox').innerHTML = `
    <p class="kick">${t('tk_phase',{n:tk.ph+1, p:esc(tx(ph.t))})}</p>
    <p class="th-h">${esc(taskT(tk))}${tk.opt?`<span class="opt">${t('opt')}</span>`:''}</p>
    <p class="meta-l"><span class="tdue ${di.cls}">${d ? '✓ '+t('due_done') : di.txt}</span></p>
    <p class="lead">${tx(tk.why)}</p>
    ${tool}
    ${clHtml(tk)}
    <h2>${t('tk_how')}</h2>
    <div class="card"><ul class="tips">${tx(tk.tips).map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>
    <h2>${t('tk_notes')}</h2>
    <textarea class="th-in" placeholder="${esc(t('tk_notes_ph'))}" oninput="setNote('${tk.id}',this.value)">${esc(thesis.notes[tk.id]||'')}</textarea>
    <p class="hint" style="margin:4px 0 16px">${t('tk_auto')}</p>
    <button class="btn ${d?'ghost donebtn on':'primary'}" onclick="toggleTask('${tk.id}')">${t(d?'tk_isdone':'tk_done')}</button>
    <div class="tnav">${prev?`<button class="sbtn" onclick="openTask('${prev.id}')">‹ ${esc(taskT(prev))}</button>`:''}${next?`<button class="sbtn r" onclick="openTask('${next.id}')">${esc(taskT(next))} ›</button>`:''}</div>`;
}
function clHtml(tk){
  const items = taskCl(tk); if(!items) return '';
  const pre = tk.id + (useAlt(tk) ? ':a' : ':');
  return `<h2>${t('tk_checklist')}</h2><div class="card cl" style="padding:2px 14px">${tx(items).map((s,i)=>{ const k = pre+i, on = !!thesis.checks[k];
    return `<label class="${on?'on':''}"><input type="checkbox" ${on?'checked':''} onchange="clSet('${tk.id}','${k}',this)"><span>${esc(s)}</span></label>`; }).join('')}</div>`;
}
function clSet(id, k, el){
  thesis.checks[k] = el.checked; el.parentNode.classList.toggle('on', el.checked);
  const tk = TASKS.find(x=>x.id===id), pre = id + (useAlt(tk) ? ':a' : ':'), n = tx(taskCl(tk)).length;
  let all = true; for(let i=0;i<n;i++) if(!thesis.checks[pre+i]) all = false;
  if(all && !thesis.done[id]){ thesis.done[id] = true; saveThesis(); stepSpark(el); renderTask(); renderThesisNav(); return; }
  saveThesis();
}
function checksHtml(list){ return list.map(c=>`<li><span class="ci ${c.ok?'ok':'no'}">${c.ok?'✓':'!'}</span><span>${c.txt}</span></li>`).join(''); }

/* ---------- Werkzeuge je Aufgabe ---------- */
const TOOLS = {};
// 1 · Themenideen sammeln und Literatur zählen
TOOLS.ideas = ()=>{
  const ideas = thesis.ideas;
  return `<h2>${t('id_h')}</h2><div class="card">
    ${thesis.topic ? `<p class="hint ok" style="margin:0 0 6px">${t('id_picked')}: <b>${esc(thesis.topic)}</b></p>` : ''}
    ${ideas.length ? ideas.map((o,i)=>{ const on = o.t===thesis.topic;
      return `<div class="irow ${on?'on':''}"><div class="it">${esc(o.t)}</div><div class="ib">
        <button class="sbtn" onclick="countIdea(${i})" ${o.busy?'disabled':''}>${t('id_count')}</button>
        ${on ? '' : `<button class="sbtn pri" onclick="pickIdea(${i})">${t('id_pick')}</button>`}
        <button class="sbtn x" onclick="delIdea(${i})" aria-label="${esc(t('watch_remove'))}" title="${esc(t('watch_remove'))}">✕</button></div>
        ${o.busy || o.c!=null || o.err ? `<div class="cnt">${cntText(o)}</div>` : ''}</div>`; }).join('')
      : `<p class="small muted" style="margin:0">${t('id_empty')}</p>`}
    <div class="addrow"><input class="th-in" id="ideaIn" maxlength="200" placeholder="${esc(t('id_ph'))}" onkeydown="if(event.key==='Enter')addIdea()"><button class="sbtn pri" onclick="addIdea()">${t('id_add')}</button></div>
    <p class="hint">${t('cnt_note')}</p></div>`;
};
function cntText(o){
  if(o.busy) return t('id_counting');
  if(o.err) return t('cnt_err');
  return t('cnt_res',{n:fmtN(o.c)}) + ' · ' + t(o.c < 30 ? 'cnt_low' : o.c > 5000 ? 'cnt_high' : 'cnt_mid');
}
function addIdea(){
  const el = document.getElementById('ideaIn'), v = el.value.replace(/\s+/g,' ').trim();
  if(!v) return;
  if(!thesis.ideas.some(o=>o.t===v)) thesis.ideas.push({t:v});
  saveThesis(); renderTask();
  const n = document.getElementById('ideaIn'); if(n) n.focus();
}
function delIdea(i){ thesis.ideas.splice(i,1); saveThesis(); renderTask(); }
function pickIdea(i){ thesis.topic = thesis.ideas[i].t; saveThesis(); toast(t('t_topic_set')); renderTask(); setTopTitle(); }
async function litCount(q){
  let terms = extractTerms(q);
  try{ const info = await understandQuery(q); if(info && info.enTerms && info.enTerms.length) terms = info.enTerms; }catch(e){}
  const s = terms.slice(0,4).join(' ').replace(/[,|:]/g,' ').trim();
  const d = await oaFetch(OA+'?filter=title_and_abstract.search:'+encodeURIComponent(s)+'&per-page=1&select=id');
  return d.meta.count;
}
function countIdea(i){
  const o = thesis.ideas[i]; if(!o || o.busy) return;
  o.busy = true; o.err = false; renderTask();
  litCount(o.t).then(n=>{ o.c = n; }).catch(()=>{ o.err = true; }).finally(()=>{
    delete o.busy; saveThesis();
    if(document.querySelector('.screen.active')?.id==='task' && curTask==='topic') renderTask();
  });
}
// 2 · Grundrecherche mit der PaperScout-Suche
TOOLS.basic = ()=> `<h2>${t('bs_topic')}</h2><div class="card">
    ${thesis.topic ? `<p style="margin:0 0 12px;font-weight:600">${esc(thesis.topic)}</p><button class="btn primary" onclick="searchFor(thesis.topic)">${t('bs_go')}</button>`
      : `<p class="small muted" style="margin:0 0 12px">${t('bs_none')}</p><button class="btn ghost" onclick="openTask('topic')">${t('bs_go_ideas')}</button>`}
  </div>${searchesCard()}`;
function searchesCard(){
  const l = projects.slice(0, 5); if(!l.length) return '';
  return `<h2>${t('bs_hist')}</h2><div class="card" style="padding:4px 8px">${l.map(pr=>`<div class="trow" onclick="loadProject('${pr.id}')"><div class="tn">${esc(titleOf(pr))}<small>${t('arch_meta',{d:dateLabel(pr), n:recommended(pr).length, a:fmt(avg(pr))})}</small></div><span class="arrow">›</span></div>`).join('')}</div>`;
}
// 3 · Arbeitstitel mit einfachen Prüfregeln
TOOLS.title = ()=> `<h2>${t('ti_l')}</h2><div class="card">
    <input class="th-in" maxlength="200" value="${esc(thesis.title||'')}" placeholder="${esc(t('ti_ph'))}" oninput="titleInput(this.value)">
    <ul class="checks" id="titleChecks">${checksHtml(titleChecks(thesis.title||''))}</ul></div>`;
function titleInput(v){ thesis.title = v.replace(/\s+/g,' ').trim(); saveThesis(); document.getElementById('titleChecks').innerHTML = checksHtml(titleChecks(v)); setTopTitle(); }
function titleChecks(v){
  const s = v.trim(); if(!s) return [];
  const n = s.split(/\s+/).length;
  const scope = /[:–—]|\s-\s|\b(am beispiel|bei|im|unter|für|anhand|mittels|in der|in den|befragung|analyse|studie|untersuchung|fallstudie|among|for|at|using|survey|study|analysis|case|evidence|entre|para|mediante|estudio|encuesta|análisis|caso)\b/i.test(s);
  const vague = /\b(aspekte?|verschiedene[nrs]?|einige[nrs]?|diverse[nr]?|aspects?|various|some|several|aspectos?|varios|varias|algunos|algunas)\b/i.test(s);
  return [
    {ok:n>=5 && n<=20, txt:t(n<5?'tc_len_short':n>20?'tc_len_long':'tc_len_ok',{n})},
    {ok:scope, txt:t(scope?'tc_scope_ok':'tc_scope_no')},
    {ok:!vague, txt:t(vague?'tc_vague_no':'tc_vague_ok')}
  ];
}
// 4 · Forschungsfrage bauen und prüfen
TOOLS.question = ()=>{
  const b = thesis.qb || {x:'', y:'', z:''};
  const inp = (k)=>`<input class="th-in" maxlength="120" value="${esc(b[k]||'')}" placeholder="${esc(t('q_'+k+'_ph'))}" oninput="qbSet('${k}',this.value)">`;
  return `<h2>${t('q_build')}</h2><div class="card">
      <label class="fld"><span>${t('q_x')}</span>${inp('x')}</label>
      <label class="fld"><span>${t('q_y')}</span>${inp('y')}</label>
      <label class="fld" style="margin:0"><span>${t('q_z')}</span>${inp('z')}</label>
      <div id="qSugg">${qSuggHtml()}</div></div>
    <h2>${t('q_own')}</h2><div class="card">
      <textarea class="th-in" id="qIn" maxlength="400" placeholder="${esc(t('q_own_ph'))}" oninput="qInput(this.value)">${esc(thesis.question||'')}</textarea>
      <ul class="checks" id="qChecks">${checksHtml(qChecks(thesis.question||''))}</ul>
      <div class="btnrow" style="margin:12px 0 0"><button class="sbtn pri" id="qSearch" onclick="searchFor(thesis.question)" ${thesis.question?'':'disabled'}>${t('q_search')}</button></div>
      <p class="hint">${t('q_note')}</p></div>`;
};
function qSuggHtml(){
  const b = thesis.qb || {}; qSugg = [];
  if(!b.x || !b.y) return '';
  const T = Q_TPL[L] || Q_TPL.en;
  qSugg = (b.z ? T.z : T.n).map(s=>fill(s, {x:b.x, y:b.y, z:b.z||''}));
  return `<p class="small muted" style="margin:14px 0 0">${t('q_sugg')}</p>` + qSugg.map((s,i)=>`<button class="chip" onclick="useQ(${i})">${esc(s)}</button>`).join('');
}
function qbSet(k, v){ thesis.qb = thesis.qb || {}; thesis.qb[k] = v.replace(/\s+/g,' ').trim(); saveThesis(); document.getElementById('qSugg').innerHTML = qSuggHtml(); }
function useQ(i){ const s = qSugg[i]; if(!s) return; const el = document.getElementById('qIn'); el.value = s; qInput(s); el.focus(); }
function qInput(v){
  thesis.question = v.replace(/\s+/g,' ').trim(); saveThesis();
  document.getElementById('qChecks').innerHTML = checksHtml(qChecks(v));
  document.getElementById('qSearch').disabled = !thesis.question;
}
function qChecks(v){
  const s = v.trim().replace(/^¿\s*/,''); if(!s) return [];
  const n = s.split(/\s+/).length, low = s.toLowerCase();
  const open = /^(wie|welche[nmrs]?|inwiefern|inwieweit|warum|weshalb|wieso|was|wodurch|wozu|in welche[mnr]?|unter welchen|how|what|which|why|to what extent|in what|under what|cómo|como|qué|que|cuál|cuáles|por qué|en qué|hasta qué|de qué)\b/i.test(s);
  const scope = /\b(bei|in|im|unter|am beispiel|zwischen|seit|innerhalb|während|among|within|during|between|since|across|entre|durante|desde|dentro)\b|\d{4}/i.test(low);
  const many = (s.match(/\?/g)||[]).length > 1 || (low.match(/\b(und|and|y)\b/g)||[]).length > 2;
  return [
    {ok:/[?？]$/.test(s), txt:t(/[?？]$/.test(s)?'qc_mark_ok':'qc_mark_no')},
    {ok:open, txt:t(open?'qc_open_ok':'qc_open_no')},
    {ok:n>=8 && n<=35, txt:t(n<8?'qc_len_short':n>35?'qc_len_long':'qc_len_ok')},
    {ok:scope, txt:t(scope?'qc_scope_ok':'qc_scope_no')},
    {ok:!many, txt:t(many?'qc_one_no':'qc_one_ok')}
  ];
}
// 5 · Betreuung: Kontakt, Stand und Vorlage für die Anfrage
TOOLS.sup = ()=>{
  const s = thesis.sup || {};
  const inp = (k, type)=>`<input class="th-in" ${type?`type="${type}"`:''} maxlength="120" value="${esc(s[k]||'')}" placeholder="${esc(k==='name'?t('sp_name_ph'):'')}" oninput="supSet('${k}',this.value)">`;
  return `<div class="card">
      <div class="fld2"><label class="fld"><span>${t('sp_name')}</span>${inp('name')}</label><label class="fld"><span>${t('sp_mail')}</span>${inp('mail','email')}</label></div>
      <label class="fld"><span>${t('sp_chair')}</span>${inp('chair')}</label>
      <div class="fld" style="margin:0"><span>${t('sp_status')}</span><div class="seg">${[0,1,2].map(i=>`<button class="${(s.st||0)===i?'on':''}" onclick="supStatus(${i})">${t('sp_s'+i)}</button>`).join('')}</div></div>
    </div>
    <h2>${t('sp_tpl')}</h2><div class="card">
      <div class="mailbox" id="mailBox">${esc(mailText().full)}</div>
      <div class="btnrow" style="margin:0"><button class="sbtn pri" onclick="copyMail()">${t('sp_copy')}</button><a class="sbtn" id="mailTo" href="${mailHref()}">${t('sp_mailto')}</a></div>
      <p class="hint">${t('sp_note')}</p></div>`;
};
function mailText(){
  const s = thesis.sup || {}, M = MAIL[L] || MAIL.en, ty = tx(typeOf().tl), topic = thesis.title || thesis.topic || '…';
  const v = {type:ty, topic, name:s.name ? ' '+s.name : '', field:thesis.field||'', from:dFmt(dParse(thesis.start),true), to:dFmt(dParse(thesis.due),true), q:thesis.question||''};
  const subj = fill(M.subj, v);
  const body = [fill(M.hi, v), '', fill(thesis.field ? M.intro : M.intro0, v) + (thesis.question ? ' ' + fill(M.q, v) : ''), '', M.ask, '', M.bye].join('\n');
  return {subj, body, full: subj + '\n\n' + body};
}
function mailHref(){
  const s = thesis.sup || {}, m = mailText();
  return 'mailto:' + String(s.mail||'').replace(/[^\w.@+-]/g,'') + '?subject=' + encodeURIComponent(m.subj) + '&body=' + encodeURIComponent(m.body);
}
function supSet(k, v){
  thesis.sup = thesis.sup || {}; thesis.sup[k] = v.trim(); saveThesis();
  document.getElementById('mailBox').textContent = mailText().full; document.getElementById('mailTo').href = mailHref();
}
function supStatus(i){
  thesis.sup = thesis.sup || {}; thesis.sup.st = i;
  if(i===2 && !thesis.done.sup){ thesis.done.sup = true; stepSpark(); renderThesisNav(); }
  saveThesis(); renderTask();
}
function copyMail(){ try{ navigator.clipboard && navigator.clipboard.writeText(mailText().full); }catch(e){} toast(t('t_copied')); }
// 6 · Gliederung mit Vorlagen und Umfang
TOOLS.outline = ()=>{
  const o = thesis.outline, ty = typeOf();
  if(!olTpl) olTpl = thesis.method==='review' ? 'lit' : 'emp';
  return `<h2>${t('ol_tpl')}</h2><div class="card">
      <div class="seg" style="margin:0 0 12px">${Object.keys(OUTLINES).map(k=>`<button class="${olTpl===k?'on':''}" onclick="olTpl='${k}';olConfirm=false;renderTask()">${tx(OUTLINES[k].t)}</button>`).join('')}</div>
      ${olConfirm ? `<p class="small" style="margin:0 0 8px;color:var(--warn-ink)">${t('ol_apply_q')}</p><div class="btnrow" style="margin:0"><button class="sbtn" onclick="olConfirm=false;renderTask()">${t('arch_cancel')}</button><button class="sbtn pri" onclick="olApply(true)">${t('ol_apply_yes')}</button></div>`
        : `<button class="sbtn ${o.length?'':'pri'}" onclick="olApply(false)">${t('ol_apply')}</button>`}
    </div>
    <h2>${t('ol_h')}</h2><div class="card">
      <label class="fld"><span>${t('ol_total')}</span><input class="th-in" type="number" min="500" max="200000" step="500" value="${totalWords()}" oninput="olWords(this.value)" style="max-width:170px"></label>
      <p class="hint" style="margin:-8px 0 14px">${t('ol_total_hint',{type:esc(tx(ty.tl)), w:fmtN(ty.words)})}</p>
      <div id="olList">${olListHtml()}</div>
      <div class="btnrow" style="margin:12px 0 0"><button class="sbtn" onclick="olAdd()">${t('ol_add')}</button><button class="sbtn" onclick="olCopy()" ${o.length?'':'disabled'}>${t('ol_copy')}</button></div>
    </div>`;
};
function olListHtml(){
  const o = thesis.outline;
  if(!o.length) return `<p class="small muted" style="margin:0">${t('ol_empty')}</p>`;
  return `<div class="oline small muted" style="padding:0 0 2px"><span></span><span>${t('ol_col_t')}</span><span>${t('ol_col_p')}</span><span></span></div>`
    + o.map((c,i)=>`<div class="oline"><span class="onr">${i+1}</span><input class="th-in" maxlength="120" value="${esc(c.t)}" oninput="olSet(${i},'t',this.value)" aria-label="${esc(t('ol_col_t'))} ${i+1}"><input class="th-in" type="number" min="0" max="100" value="${+c.p||0}" oninput="olSet(${i},'p',this.value)" aria-label="${esc(t('ol_col_p'))}"><button class="sbtn x" onclick="olDel(${i})" aria-label="${esc(t('watch_remove'))}">✕</button></div>`).join('')
    + `<p class="hint" id="olSum">${olSumText()}</p>`;
}
function olSumText(){ const p = thesis.outline.reduce((a,c)=>a+(+c.p||0),0); return p===100 ? t('ol_sum',{p, w:fmtN(totalWords())}) : `<span style="color:var(--warn-ink)">${t('ol_sum_warn',{p})}</span>`; }
function olApply(sure){
  if(thesis.outline.length && !sure){ olConfirm = true; renderTask(); return; }
  thesis.outline = OUTLINES[olTpl].ch.map(([n,p])=>({t:tx(n), p, w:0}));
  olConfirm = false; saveThesis(); renderTask();
}
function olSet(i, k, v){ const c = thesis.outline[i]; if(!c) return; c[k] = k==='p' ? Math.max(0, Math.min(100, +v||0)) : v; saveThesis(); const s = document.getElementById('olSum'); if(s) s.innerHTML = olSumText(); }
function olAdd(){ thesis.outline.push({t:t('ol_new'), p:0, w:0}); saveThesis(); renderTask(); }
function olDel(i){ thesis.outline.splice(i,1); saveThesis(); renderTask(); }
function olWords(v){ const n = Math.round(+v); if(n >= 500) thesis.words = n; saveThesis(); const s = document.getElementById('olSum'); if(s) s.innerHTML = olSumText(); }
function olCopy(){
  const txt = thesis.outline.map((c,i)=>`${i+1}. ${c.t}`).join('\n');
  try{ navigator.clipboard && navigator.clipboard.writeText(txt); }catch(e){}
  toast(t('t_copied'));
}
// 7 · Anmeldung
TOOLS.register = ()=> `<div class="card"><label class="fld" style="margin:0"><span>${t('rg_date')}</span><input class="th-in" type="date" value="${thesis.regDate||''}" onchange="thesis.regDate=this.value;saveThesis()" style="max-width:210px"></label>
    <p class="hint">${t('rg_due_hint')} <button class="linkbtn" onclick="openSetup()">${t('h_edit')} ›</button></p></div>`;
// 8 · Literaturrecherche
TOOLS.lit = ()=>{
  const n = allSaved().length, g = srcGoal();
  return `<div class="card"><p style="margin:0 0 8px">${t('lt_count',{n, g})}</p><div class="pbar"><i style="width:${pct(n,g)}%"></i></div>
    <div class="btnrow" style="margin:14px 0 0">${thesis.question ? `<button class="sbtn pri" onclick="searchFor(thesis.question)">${t('lt_q')}</button>` : ''}<button class="sbtn ${thesis.question?'':'pri'}" onclick="newSearch()">${t('lt_new')}</button><button class="sbtn" onclick="openLit()">${t('lt_open')}</button></div></div>${searchesCard()}`;
};
TOOLS.litlink = ()=> `<div class="btnrow" style="margin:0 0 6px"><button class="sbtn" onclick="openLit()">${ICO_BOOK} ${t('lt_open')} (${allSaved().length})</button></div>`;
// 9 · Forschungsdesign
TOOLS.design = ()=>{
  const m = METHODS.find(x=>x.id===thesis.method);
  return `<h2>${t('ds_pick')}</h2><div class="mcards">${METHODS.map(x=>`<button class="mcard ${thesis.method===x.id?'on':''}" onclick="pickMethod('${x.id}')"><b>${tx(x.t)}</b><span>${tx(x.s)}</span></button>`).join('')}</div>
    ${m ? `<div class="card" style="margin-top:10px"><p style="margin:0 0 4px;font-weight:700">${tx(m.t)}</p><p style="margin:0;font-size:14px">${tx(m.d)}</p></div>` : ''}`;
};
function pickMethod(id){ thesis.method = thesis.method===id ? null : id; saveThesis(); renderTask(); }
TOOLS.methodnote = ()=>{
  const m = METHODS.find(x=>x.id===thesis.method);
  return `<div class="card soft" style="padding:10px 14px"><span class="small">${m ? t('ds_your',{m:esc(tx(m.t))}) : t('ds_none')}</span> <button class="linkbtn" onclick="openTask('design')">${m ? t('ds_change') : t('ds_go')} ›</button></div>`;
};
// 10 · Rohfassung: Wörter pro Kapitel
TOOLS.draft = ()=>{
  const o = thesis.outline;
  if(!o.length) return `<div class="card"><p class="small muted" style="margin:0 0 12px">${t('dr_none')}</p><button class="sbtn pri" onclick="openTask('outline')">${t('dr_go_outline')}</button></div>`;
  return `<h2>${t('dr_h')}</h2><div class="card"><div id="drSum">${drSumHtml()}</div>
    ${o.map((c,i)=>`<div class="wrow"><div class="wn">${esc(c.t||'–')}<small>${t('dr_goal',{n:fmtN(chGoal(c))})}</small><div class="pbar"><i id="drb${i}" style="width:${pct(+c.w||0, chGoal(c))}%"></i></div></div><input class="th-in" type="number" min="0" step="50" value="${c.w||''}" placeholder="0" oninput="drSet(${i},this.value)" aria-label="${esc(t('dr_words'))}: ${esc(c.t)}"></div>`).join('')}
    <p class="hint">${t('dr_hint')}</p></div>`;
};
function drSumHtml(){
  const w = wordsWritten(), g = totalWords(), tk = TASKS.find(x=>x.id==='draft'), due = taskDue(tk), days = daysBetween(today0(), due), rest = g - w;
  const rate = rest <= 0 ? `<p class="hint ok">${t('dr_rate_done')}</p>` : days > 0 ? `<p class="hint">${t('dr_rate',{d:dFmt(due,true), n:fmtN(Math.ceil(rest/days))})}</p>` : '';
  return `<p style="margin:0 0 8px">${t('dr_total',{w:fmtN(w), g:fmtN(g)})}</p><div class="pbar"><i style="width:${pct(w,g)}%"></i></div>${rate}<div style="height:8px"></div>`;
}
function drSet(i, v){
  const c = thesis.outline[i]; if(!c) return;
  c.w = Math.max(0, Math.round(+v||0)); saveThesis();
  document.getElementById('drb'+i).style.width = pct(c.w, chGoal(c))+'%';
  document.getElementById('drSum').innerHTML = drSumHtml();
}
// 11 · Literaturangaben prüfen (Prüfmodus aus v3)
TOOLS.sources = ()=>{ const n = allSaved().length;
  return `<div class="card"><button class="btn primary" onclick="checkOwn()">${t('sc_go')}</button>${n ? `<p class="hint">${t('sc_saved',{n})}</p>` : ''}</div>`; };

/* ---------- Literaturverzeichnis (alle gespeicherten Quellen) ---------- */
function renderLit(){
  const list = allSaved().sort((a,b)=>apaCitation(a.x).localeCompare(apaCitation(b.x)));
  const g = thesis ? srcGoal() : 30;
  document.getElementById('litBox').innerHTML = `
    <p class="kick">${t('li_kick')}</p>
    <p class="th-h">${t('li_h')}</p>
    <p class="lead">${t('li_p',{n:list.length, g})}</p>
    ${list.length ? `<div class="btnrow"><button class="sbtn pri" onclick="litCopy()">${t('watch_copy')}</button><button class="sbtn" onclick="litExport('bib')">${t('watch_bib')}</button><button class="sbtn" onclick="litExport('ris')">${t('watch_ris')}</button></div>
      <div class="card" style="padding:2px 14px">${list.map(({x,pr})=>`<div class="litem"><div class="lc">${esc(apaCitation(x))}</div>
        <div class="lm"><span>${t('li_from',{p:esc(titleOf(pr))})}</span>${x.doi ? `<a class="sbtn" href="https://doi.org/${esc(x.doi)}" target="_blank" rel="noopener">${t('li_open')}</a>` : ''}<button class="sbtn" onclick="litRemove('${pr.id}',${x.id})">${t('watch_remove')}</button></div></div>`).join('')}</div>`
      : `<div class="card soft"><p class="small muted" style="margin:0 0 12px">${t('li_empty')}</p><button class="sbtn pri" onclick="newSearch()">${t('lt_new')}</button></div>`}
    <div class="btnrow"><button class="sbtn" onclick="newSearch()">${t('lt_new')}</button><button class="sbtn" onclick="checkOwn()">${t('li_check')}</button></div>`;
}
function litRemove(pid, xid){
  const pr = projects.find(p=>p.id===pid); if(!pr) return;
  pr.watch = (pr.watch||[]).filter(i=>i!==xid);
  saveProjects(); toast(t('t_watch_removed')); renderLit(); renderThesisNav();
}
function litCopy(){
  const txt = allSaved().map(o=>apaCitation(o.x)).sort((a,b)=>a.localeCompare(b)).join('\n\n');
  try{ navigator.clipboard && navigator.clipboard.writeText(txt); }catch(e){}
  toast(t('t_apa_copied'));
}
function litExport(kind){
  const list = allSaved().map(o=>o.x); if(!list.length) return;
  const name = 'thesis-literatur.'+kind;
  const blob = new Blob([kind==='bib' ? toBib(list) : toRis(list)], {type: kind==='bib' ? 'application/x-bibtex' : 'application/x-research-info-systems'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast(t('t_export',{f:name}));
}

/* ---------- Demo: Beispiel-Thesis mitten in der Arbeit, Daten relativ zu heute ---------- */
function demoBanner(){
  if(!DEMO) return '';
  return `<div class="demoline" title="${esc(t('demo_p'))}"><span><b>${t('demo_l')}</b> · ${t('demo_s')}</span><button class="linkbtn" onclick="demoReset()">${t('demo_reset')}</button></div>`;
}
function demoReset(){
  try{ ['ps4demo_thesis','ps4demo_projects','ps4demo_last'].forEach(k=>localStorage.removeItem(k)); }catch(e){}
  thesis = null; projects = []; current = null;
  demoSeed(); toast(t('t_demo_reset'));
}
function demoThesis(){
  const td = today0(), de = L==='de', iso = n=>dIso(addDays(td, n));
  const q = de ? 'Wie beeinflusst Social-Media-Marketing die Markenloyalität bei Studierenden in Deutschland?' : 'How does social media marketing influence brand loyalty among university students in Germany?';
  return {v:1, created:Date.now(), demo:true, type:'ba', field:de?'BWL':'Business', start:iso(-35), due:iso(49), regDate:iso(-28),
    topic: de ? 'Social-Media-Marketing und Markenloyalität' : 'Social media marketing and brand loyalty',
    title: de ? 'Social-Media-Marketing und Markenloyalität: Eine Befragung von Studierenden in Deutschland' : 'Social media marketing and brand loyalty: A survey of university students in Germany',
    question:q, method:'survey',
    qb: de ? {x:'Social-Media-Marketing', y:'die Markenloyalität', z:'Studierenden in Deutschland'} : {x:'social media marketing', y:'brand loyalty', z:'university students in Germany'},
    ideas: de ? [{t:'Social-Media-Marketing und Markenloyalität', c:5169}, {t:'Influencer-Werbung und Kaufentscheidungen der Generation Z'}, {t:'Nachhaltigkeitsberichte von Familienunternehmen im Mittelstand', c:33}]
              : [{t:'Social media marketing and brand loyalty', c:5169}, {t:'Influencer advertising and Gen Z purchase decisions'}, {t:'Sustainability reports of family businesses', c:33}],
    sup:{name:'Prof. Dr. Muster', mail:'', chair:de?'Lehrstuhl für Marketing':'Chair of Marketing', st:2},
    done:{topic:true, basic:true, title:true, question:true, sup:true, outline:true, register:true},
    checks:{'register:0':true,'register:1':true,'register:2':true,'register:3':true,'register:4':true,'theory:0':true,'theory:1':true},
    notes: de ? {question:'Mit der Betreuung besprochen: Fokus auf Instagram und TikTok.', sup:'Zusage per Mail. Nächstes Treffen in 4 Wochen.'}
              : {question:'Discussed with supervisor: focus on Instagram and TikTok.', sup:'Confirmed by email. Next meeting in 4 weeks.'},
    outline: OUTLINES.emp.ch.map(([n,p],i)=>({t:tx(n), p, w:[600,1400,0,0,0,0,0][i]}))
  };
}
function demoSeed(){
  thesis = demoThesis(); saveThesis();
  // Beispiel-Recherche mit echten Papers aus OpenAlex (vorher einmal gesucht und gespeichert)
  fetch('demo-projects.json').then(r=>r.ok ? r.json() : []).then(arr=>{
    if(!Array.isArray(arr) || !arr.length) return;
    projects = arr.map(o=>{ o.created = Date.now() - 2*864e5; return reviveProject(o); });
    let maxId = 999; projects.forEach(pr=>pr.papers.forEach(x=>{ if(x.id > maxId) maxId = x.id; })); nextId = maxId + 1;
    saveProjects(); try{ localStorage.setItem(LAST_KEY, projects[0].id); }catch(e){}
    renderSide(); thesisRerender();
  }).catch(()=>{});
  show('home', false);
}

/* ===================== Phase 5: Verteidigung ===================== */
Object.assign(STR.de, {
  ms_def:'Verteidigung {d}', ms_def_open:'Verteidigung: Termin noch offen', df_ph_open:'Termin offen',
  su_def:'Gibt es eine Verteidigung (Kolloquium)?', su_def_y:'Ja', su_def_n:'Nein',
  df_set_h:'Termin und Ablauf', df_date:'Termin der Verteidigung', df_talk:'Vortrag', df_qa:'Fragerunde', df_min:'{n} Min.', df_mode:'Ort', df_site:'Vor Ort', df_online:'Online',
  df_left:'Noch <b>{n} Tage</b> bis zur Verteidigung.', df_left0:'<b>Heute ist deine Verteidigung.</b> Viel Erfolg!', df_past:'Die Verteidigung war am {d}.',
  df_none:'Bei mir gibt es keine Verteidigung', df_none_hint:'Die Phase wird dann ausgeblendet. Unter „Plan bearbeiten“ kannst du sie wieder einschalten.', t_def_off:'Phase Verteidigung ausgeblendet',
  df_out_h:'Dein Vortrag in {n} Minuten', df_out_p:'Erstellt aus deiner Thesis. Trag zu jedem Abschnitt deine Kernbotschaft ein. Sie erscheint auch im Probelauf.', df_slides1:'1 Folie', df_slides:'{n} Folien', df_msg_ph:'Kernbotschaft in einem Satz', df_copy:'Gliederung kopieren', df_title_slide:'Plus eine Titelfolie mit Titel, Name und Betreuung.',
  sec_intro:'Einstieg und Motivation', sec_q:'Forschungsfrage und Ziel', sec_theo:'Theorie und Forschungsstand', sec_meth:'Methode', sec_res:'Ergebnisse', sec_end:'Fazit, Grenzen und Ausblick',
  sp_intro:'Warum ist das Thema wichtig? Ein Beispiel oder eine Zahl hilft beim Einstieg.', sp_q0:'Deine Forschungsfrage in einem Satz.', sp_theo:'Die 2–3 wichtigsten Konzepte und Studien, auf die du aufbaust.', sp_meth:'{m}: Vorgehen, Daten oder Stichprobe, Auswertung.', sp_meth0:'Wie bist du vorgegangen, und warum so?', sp_res:'Deine 2–3 Kernergebnisse, am besten als Grafik.', sp_end:'Antwort auf die Frage, ehrliche Grenzen, was als Nächstes kommt.',
  dq_h:'Fragentraining', dq_stat:'{n} Fragen · {s} sicher · {u} unsicher · {o} offen', dq_card:'Karten üben', dq_mock:'Prüfung simulieren', dq_mock_s:'5 Fragen, je 1 Minute',
  dq_of:'Frage {i} von {n}', dq_show:'Meine Stichpunkte', dq_notes_ph:'Stichpunkte für deine Antwort', dq_sure:'Sicher', dq_unsure:'Noch unsicher', dq_end:'Beenden', dq_next:'Nächste Frage', dq_timeup:'Zeit um. Weiter zur nächsten Frage.',
  dq_round:'Runde geschafft: {n} Fragen geübt.', dq_mock_done:'Simulation fertig. Wie sicher warst du?', dq_back:'Zur Fragenliste', dq_add_ph:'Eigene Frage, z. B. aus dem Gespräch mit der Betreuung', dq_add:'Hinzufügen', dq_own:'Eigene Frage', dq_m_hint:'Wähle in der Aufgabe „Forschungsdesign wählen“ deine Methode. Dann kommen passende Methodenfragen dazu.',
  dq_all:'Alle', dq_lbl_s:'sicher', dq_lbl_u:'unsicher', dq_lbl_o:'offen', dq_g5_0:'Warum hast du deine Methode gewählt und keine andere?', dq_this_m:'diese Methode',
  rr_h:'Probelauf mit Uhr', rr_sec:'Abschnitt {i} von {n}', rr_start:'Start', rr_pause:'Pause', rr_go_on:'Weiter', rr_next:'Nächster Abschnitt', rr_finish:'Beenden und speichern', rr_reset:'Zurücksetzen', rr_total:'Gesamt {a} von {b}',
  rr_hist:'Bisherige Probeläufe', rr_none:'Noch kein Probelauf gespeichert.', rr_long:'{t} zu lang', rr_short:'{t} kürzer', rr_ok:'in der Zeit', t_rr_saved:'Probelauf gespeichert', rr_tip:'Sprich laut, als säßen die Prüfenden vor dir. „Nächster Abschnitt“ springt weiter, die Uhr zeigt, ob du im Plan bist.',
  dk_h:'Spickzettel: deine Kernquellen', dk_p:'Markiere bis zu 5 Quellen, die du im Gespräch nennen willst, und notiere in einer Zeile, warum sie wichtig sind.', dk_empty:'Du hast noch keine Quellen gemerkt. Merk dir in einer Recherche die wichtigsten Papers.', dk_note_ph:'Warum ist sie wichtig?', dk_copy:'Spickzettel kopieren', dk_max:'Höchstens 5 Kernquellen'
});
Object.assign(STR.en, {
  ms_def:'Defence {d}', ms_def_open:'Defence: date still open', df_ph_open:'Date open',
  su_def:'Is there an oral defence?', su_def_y:'Yes', su_def_n:'No',
  df_set_h:'Date and format', df_date:'Date of the defence', df_talk:'Talk', df_qa:'Questions', df_min:'{n} min', df_mode:'Where', df_site:'On site', df_online:'Online',
  df_left:'<b>{n} days</b> until your defence.', df_left0:'<b>Your defence is today.</b> Good luck!', df_past:'The defence was on {d}.',
  df_none:'I don’t have a defence', df_none_hint:'The phase will then be hidden. You can turn it back on under “Edit plan”.', t_def_off:'Defence phase hidden',
  df_out_h:'Your talk in {n} minutes', df_out_p:'Built from your thesis. Add your key message for each section. It also appears in the rehearsal.', df_slides1:'1 slide', df_slides:'{n} slides', df_msg_ph:'Key message in one sentence', df_copy:'Copy outline', df_title_slide:'Plus a title slide with title, name and supervisor.',
  sec_intro:'Opening and motivation', sec_q:'Research question and aim', sec_theo:'Theory and state of research', sec_meth:'Method', sec_res:'Results', sec_end:'Conclusion, limitations and outlook',
  sp_intro:'Why does the topic matter? An example or a number helps you start.', sp_q0:'Your research question in one sentence.', sp_theo:'The 2–3 key concepts and studies you build on.', sp_meth:'{m}: procedure, data or sample, analysis.', sp_meth0:'How did you proceed, and why?', sp_res:'Your 2–3 key results, ideally as a chart.', sp_end:'Answer to the question, honest limitations, what comes next.',
  dq_h:'Question practice', dq_stat:'{n} questions · {s} confident · {u} unsure · {o} open', dq_card:'Practise with cards', dq_mock:'Simulate the exam', dq_mock_s:'5 questions, 1 minute each',
  dq_of:'Question {i} of {n}', dq_show:'My notes', dq_notes_ph:'Bullet points for your answer', dq_sure:'Confident', dq_unsure:'Still unsure', dq_end:'Stop', dq_next:'Next question', dq_timeup:'Time’s up. Move on to the next question.',
  dq_round:'Round done: {n} questions practised.', dq_mock_done:'Simulation done. How confident were you?', dq_back:'Back to the list', dq_add_ph:'Your own question, e.g. from a talk with your supervisor', dq_add:'Add', dq_own:'Own question', dq_m_hint:'Choose your method in the task “Choose a research design”. Matching method questions will then be added.',
  dq_all:'All', dq_lbl_s:'confident', dq_lbl_u:'unsure', dq_lbl_o:'open', dq_g5_0:'Why did you choose your method and not another one?', dq_this_m:'this method',
  rr_h:'Timed rehearsal', rr_sec:'Section {i} of {n}', rr_start:'Start', rr_pause:'Pause', rr_go_on:'Resume', rr_next:'Next section', rr_finish:'Finish and save', rr_reset:'Reset', rr_total:'Total {a} of {b}',
  rr_hist:'Previous rehearsals', rr_none:'No rehearsal saved yet.', rr_long:'{t} too long', rr_short:'{t} shorter', rr_ok:'on time', t_rr_saved:'Rehearsal saved', rr_tip:'Speak out loud as if the examiners were in front of you. “Next section” moves on, the clock shows whether you are on track.',
  dk_h:'Cheat sheet: your key sources', dk_p:'Mark up to 5 sources you want to mention in the defence and note in one line why they matter.', dk_empty:'You haven’t saved any sources yet. Save the most important papers in a search.', dk_note_ph:'Why does it matter?', dk_copy:'Copy cheat sheet', dk_max:'At most 5 key sources'
});
Object.assign(STR.es, {
  ms_def:'Defensa {d}', ms_def_open:'Defensa: fecha aún abierta', df_ph_open:'Fecha abierta',
  su_def:'¿Hay defensa oral?', su_def_y:'Sí', su_def_n:'No',
  df_set_h:'Fecha y formato', df_date:'Fecha de la defensa', df_talk:'Presentación', df_qa:'Preguntas', df_min:'{n} min', df_mode:'Lugar', df_site:'Presencial', df_online:'En línea',
  df_left:'Faltan <b>{n} días</b> para tu defensa.', df_left0:'<b>Hoy es tu defensa.</b> ¡Mucha suerte!', df_past:'La defensa fue el {d}.',
  df_none:'No tengo defensa oral', df_none_hint:'La fase se ocultará. Puedes volver a activarla en «Editar plan».', t_def_off:'Fase de defensa oculta',
  df_out_h:'Tu presentación en {n} minutos', df_out_p:'Creada a partir de tu tesis. Escribe tu mensaje clave en cada sección. También aparece en el ensayo.', df_slides1:'1 diapositiva', df_slides:'{n} diapositivas', df_msg_ph:'Mensaje clave en una frase', df_copy:'Copiar esquema', df_title_slide:'Más una portada con título, nombre y tutor/a.',
  sec_intro:'Introducción y motivación', sec_q:'Pregunta de investigación y objetivo', sec_theo:'Teoría y estado de la cuestión', sec_meth:'Método', sec_res:'Resultados', sec_end:'Conclusión, limitaciones y perspectivas',
  sp_intro:'¿Por qué importa el tema? Un ejemplo o un dato ayuda a empezar.', sp_q0:'Tu pregunta de investigación en una frase.', sp_theo:'Los 2–3 conceptos y estudios clave en los que te basas.', sp_meth:'{m}: procedimiento, datos o muestra, análisis.', sp_meth0:'¿Cómo procediste y por qué?', sp_res:'Tus 2–3 resultados clave, mejor en un gráfico.', sp_end:'Respuesta a la pregunta, limitaciones honestas, qué sigue.',
  dq_h:'Práctica de preguntas', dq_stat:'{n} preguntas · {s} seguras · {u} inseguras · {o} abiertas', dq_card:'Practicar con tarjetas', dq_mock:'Simular el examen', dq_mock_s:'5 preguntas, 1 minuto cada una',
  dq_of:'Pregunta {i} de {n}', dq_show:'Mis notas', dq_notes_ph:'Puntos clave de tu respuesta', dq_sure:'Segura', dq_unsure:'Aún insegura', dq_end:'Terminar', dq_next:'Siguiente pregunta', dq_timeup:'Se acabó el tiempo. Pasa a la siguiente pregunta.',
  dq_round:'Ronda terminada: {n} preguntas practicadas.', dq_mock_done:'Simulación terminada. ¿Qué tan seguro/a estabas?', dq_back:'Volver a la lista', dq_add_ph:'Tu propia pregunta, p. ej. de una reunión con tu tutor/a', dq_add:'Añadir', dq_own:'Pregunta propia', dq_m_hint:'Elige tu método en la tarea «Elegir el diseño de investigación». Así se añaden preguntas sobre el método.',
  dq_all:'Todas', dq_lbl_s:'segura', dq_lbl_u:'insegura', dq_lbl_o:'abierta', dq_g5_0:'¿Por qué elegiste tu método y no otro?', dq_this_m:'este método',
  rr_h:'Ensayo cronometrado', rr_sec:'Sección {i} de {n}', rr_start:'Empezar', rr_pause:'Pausa', rr_go_on:'Seguir', rr_next:'Siguiente sección', rr_finish:'Terminar y guardar', rr_reset:'Reiniciar', rr_total:'Total {a} de {b}',
  rr_hist:'Ensayos anteriores', rr_none:'Aún no hay ensayos guardados.', rr_long:'{t} de más', rr_short:'{t} más corto', rr_ok:'a tiempo', t_rr_saved:'Ensayo guardado', rr_tip:'Habla en voz alta como si el tribunal estuviera delante. «Siguiente sección» avanza y el reloj muestra si vas a tiempo.',
  dk_h:'Chuleta: tus fuentes clave', dk_p:'Marca hasta 5 fuentes que quieras mencionar en la defensa y anota en una línea por qué importan.', dk_empty:'Aún no has guardado fuentes. Guarda los papers más importantes en una búsqueda.', dk_note_ph:'¿Por qué es importante?', dk_copy:'Copiar chuleta', dk_max:'Como máximo 5 fuentes clave'
});

PHASES.push({f:null, def:true, t:{de:'Verteidigung', en:'Defence', es:'Defensa'}, s:{de:'Verteidigung', en:'Defence', es:'Defensa'},
  d:{de:'Vortrag, Fragen, Probelauf', en:'Talk, questions, rehearsal', es:'Presentación, preguntas, ensayo'}});

// Die alte Einzel-Aufgabe „Verteidigung vorbereiten“ wird durch die eigene Phase ersetzt
{ const i = TASKS.findIndex(x=>x.id==='defense'); if(i >= 0) TASKS.splice(i, 1); }
TASKS.push(
  {id:'def_fmt', ph:4, dd:21, tool:'defFmt',
    t:{de:'Termin und Ablauf klären', en:'Clarify date and format', es:'Aclarar fecha y formato'},
    why:{de:'Viele Studiengänge verlangen ein Kolloquium: Du stellst deine Arbeit kurz vor und beantwortest Fragen. Kläre früh, wann, wo und wie lange.', en:'Many programmes require an oral defence: you present your thesis briefly and answer questions. Clarify early when, where and how long.', es:'Muchas carreras exigen una defensa: presentas tu trabajo brevemente y respondes preguntas. Aclara pronto cuándo, dónde y cuánto dura.'},
    tips:{de:['Frag im Prüfungsamt oder bei der Betreuung nach den Vorgaben.','Typisch sind 10–20 Minuten Vortrag und 15–30 Minuten Fragen.','Frag, wer außer deiner Betreuung prüft. Lies, wozu diese Person forscht.'],
          en:['Ask the examination office or your supervisor about the rules.','Typical is a 10–20 minute talk and 15–30 minutes of questions.','Ask who examines besides your supervisor. Read what that person researches.'],
          es:['Pregunta en la secretaría o a tu tutor/a por las normas.','Lo típico son 10–20 minutos de presentación y 15–30 de preguntas.','Pregunta quién más evalúa. Lee sobre qué investiga esa persona.']},
    cl:{de:['Termin und Raum (oder Link) stehen fest','Prüfende sind bekannt','Vorgaben geklärt: Dauer, Folien, Handout','Technik geklärt: Laptop, Adapter, Bildschirm teilen'],
        en:['Date and room (or link) are fixed','Examiners are known','Rules clarified: length, slides, handout','Tech clarified: laptop, adapter, screen sharing'],
        es:['Fecha y sala (o enlace) confirmadas','Se conoce al tribunal','Normas aclaradas: duración, diapositivas, handout','Técnica aclarada: portátil, adaptador, compartir pantalla']}},
  {id:'def_talk', ph:4, dd:14, tool:'defTalk',
    t:{de:'Vortrag aufbauen', en:'Build your talk', es:'Preparar la presentación'},
    why:{de:'Im Vortrag zeigst du in wenigen Minuten, was deine Arbeit herausgefunden hat. Weniger ist mehr: Frage, Vorgehen, Ergebnisse, Grenzen.', en:'In the talk you show in a few minutes what your thesis found out. Less is more: question, approach, results, limitations.', es:'En la presentación muestras en pocos minutos lo que descubrió tu trabajo. Menos es más: pregunta, método, resultados, limitaciones.'},
    tips:{de:['Etwa eine Folie pro 1–2 Minuten.','Ergebnisse als Grafik, nicht als Textblock.','Die letzte Folie bleibt während der Fragen stehen. Zeig dort deine Kernaussagen.'],
          en:['About one slide per 1–2 minutes.','Show results as charts, not blocks of text.','The last slide stays up during questions. Put your key points there.'],
          es:['Más o menos una diapositiva cada 1–2 minutos.','Resultados en gráficos, no en bloques de texto.','La última diapositiva queda durante las preguntas. Pon ahí tus ideas clave.']},
    cl:{de:['Kernbotschaft der Arbeit in einem Satz formuliert','Folien erstellt','Ergebnisse als Grafik dargestellt','Grenzen der Arbeit ehrlich benannt'],
        en:['Stated the key message of the thesis in one sentence','Created the slides','Showed results as charts','Named the limitations honestly'],
        es:['Mensaje clave del trabajo en una frase','Diapositivas creadas','Resultados en gráficos','Limitaciones nombradas con honestidad']}},
  {id:'def_qs', ph:4, dd:7, tool:'defQs',
    t:{de:'Fragen trainieren', en:'Practise questions', es:'Practicar preguntas'},
    why:{de:'Die Fragerunde entscheidet oft über die Note. Die meisten Fragen sind vorhersehbar: zu Methode, Ergebnissen und Grenzen.', en:'The question round often decides the grade. Most questions are predictable: about method, results and limitations.', es:'La ronda de preguntas suele decidir la nota. La mayoría son previsibles: sobre método, resultados y limitaciones.'},
    tips:{de:['Antworte kurz: erst die Antwort, dann die Begründung.','Wenn du etwas nicht weißt, sag das und erklär, wie du es herausfinden würdest.','Kritik ist keine Niederlage. Zeig, dass du die Grenzen kennst.'],
          en:['Answer briefly: first the answer, then the reason.','If you don’t know something, say so and explain how you would find out.','Criticism is not a defeat. Show that you know the limitations.'],
          es:['Responde breve: primero la respuesta, luego la razón.','Si no sabes algo, dilo y explica cómo lo averiguarías.','La crítica no es una derrota. Muestra que conoces las limitaciones.']},
    cl:{de:['Fragen zur Methode geübt','Fragen zu Grenzen und Kritik geübt','Prüfung mindestens einmal simuliert'],
        en:['Practised method questions','Practised questions on limitations and criticism','Simulated the exam at least once'],
        es:['Preguntas sobre el método practicadas','Preguntas sobre limitaciones y críticas practicadas','Examen simulado al menos una vez']}},
  {id:'def_run', ph:4, dd:3, tool:'defRun',
    t:{de:'Probelauf mit Uhr', en:'Timed rehearsal', es:'Ensayo cronometrado'},
    why:{de:'Wer den Vortrag ein paar Mal laut gehalten hat, ist ruhiger und bleibt in der Zeit. Überziehen wirkt unvorbereitet.', en:'If you have given the talk out loud a few times, you are calmer and stay on time. Running over looks unprepared.', es:'Quien ha dado la presentación en voz alta varias veces está más tranquilo y respeta el tiempo. Pasarse parece falta de preparación.'},
    tips:{de:['Mindestens zwei Probeläufe, einer davon vor jemandem.','Plane etwa 10 % Reserve ein. Live sprichst du meist langsamer.','Übe den ersten Satz auswendig. Danach läuft es leichter.'],
          en:['At least two rehearsals, one of them in front of someone.','Plan about 10% spare time. Live, you usually speak more slowly.','Learn your first sentence by heart. After that it flows more easily.'],
          es:['Al menos dos ensayos, uno delante de alguien.','Deja un 10 % de margen. En directo sueles hablar más despacio.','Apréndete la primera frase de memoria. Después fluye mejor.']},
    cl:{de:['Vortrag einmal komplett laut gehalten','Zeit eingehalten','Vor jemandem geübt und Feedback geholt'],
        en:['Gave the whole talk out loud once','Stayed within the time','Practised in front of someone and got feedback'],
        es:['Presentación completa en voz alta una vez','Tiempo respetado','Ensayado delante de alguien con comentarios']}},
  {id:'def_day', ph:4, dd:1, tool:'defKey',
    t:{de:'Tag davor', en:'The day before', es:'El día antes'},
    why:{de:'Am Tag davor lernst du nichts Neues mehr. Jetzt geht es um Ruhe, Technik und einen kurzen Blick auf deine Kernquellen.', en:'The day before, you won’t learn anything new. Now it is about calm, tech and a quick look at your key sources.', es:'El día antes ya no aprendes nada nuevo. Ahora se trata de calma, técnica y un repaso rápido de tus fuentes clave.'},
    tips:{de:['Geh die Folien einmal durch, nicht zehnmal.','Leg Kleidung, Unterlagen und Technik am Abend bereit.','Schlaf ist wichtiger als eine letzte Wiederholung.'],
          en:['Go through the slides once, not ten times.','Lay out clothes, documents and tech the evening before.','Sleep matters more than one last review.'],
          es:['Repasa las diapositivas una vez, no diez.','Prepara ropa, documentos y técnica la noche anterior.','Dormir importa más que un último repaso.']},
    cl:{de:['Folien als PDF gesichert (Laptop und USB-Stick)','Eigene Arbeit mit Markierungen dabei','Wasser, Uhr und Notizen eingepackt','Anfahrt oder Link geprüft'],
        en:['Saved slides as PDF (laptop and USB stick)','Own thesis with highlights packed','Packed water, watch and notes','Checked the route or link'],
        es:['Diapositivas guardadas en PDF (portátil y USB)','Tu trabajo con marcas a mano','Agua, reloj y notas preparados','Ruta o enlace comprobados']}}
);

// Fragenbank: allgemein und je Methode. {m} = Name der Methode
const DQ_BANK = {
  g:[
    ['g1','Fass deine Arbeit in zwei Sätzen zusammen.','Summarise your thesis in two sentences.','Resume tu trabajo en dos frases.'],
    ['g2','Warum hast du dieses Thema gewählt, und warum ist es relevant?','Why did you choose this topic, and why does it matter?','¿Por qué elegiste este tema y por qué es relevante?'],
    ['g3','Wie lautet deine Forschungsfrage, und wie hast du sie beantwortet?','What is your research question, and how did you answer it?','¿Cuál es tu pregunta de investigación y cómo la respondiste?'],
    ['g4','Was ist dein wichtigstes Ergebnis?','What is your most important result?','¿Cuál es tu resultado más importante?'],
    ['g5','Deine Methode ist {m}. Warum diese und keine andere?','Your method is {m}. Why this one and not another?','Tu método es {m}. ¿Por qué este y no otro?'],
    ['g6','Wo liegen die Grenzen deiner Arbeit?','What are the limitations of your thesis?','¿Cuáles son las limitaciones de tu trabajo?'],
    ['g7','Was würdest du heute anders machen?','What would you do differently today?','¿Qué harías diferente hoy?'],
    ['g8','Wie passen deine Ergebnisse zu bisherigen Studien?','How do your results fit with previous studies?','¿Cómo encajan tus resultados con estudios anteriores?'],
    ['g9','Welche Quelle war für dich am wichtigsten, und warum?','Which source was most important to you, and why?','¿Qué fuente fue la más importante para ti y por qué?'],
    ['g10','Was folgt aus deinen Ergebnissen für die Praxis?','What do your results mean for practice?','¿Qué implican tus resultados para la práctica?'],
    ['g11','Welche Fragen bleiben offen für künftige Forschung?','Which questions remain open for future research?','¿Qué preguntas quedan abiertas para futuras investigaciones?'],
    ['g12','Erkläre den zentralen Begriff deiner Arbeit in einfachen Worten.','Explain the central concept of your thesis in simple words.','Explica el concepto central de tu trabajo con palabras sencillas.']
  ],
  survey:[
    ['sv1','Wie hast du deine Stichprobe gewonnen, und wie repräsentativ ist sie?','How did you recruit your sample, and how representative is it?','¿Cómo obtuviste tu muestra y qué tan representativa es?'],
    ['sv2','Wie hast du die Qualität deiner Skalen geprüft, z. B. die Reliabilität?','How did you check the quality of your scales, e.g. reliability?','¿Cómo comprobaste la calidad de tus escalas, p. ej. la fiabilidad?'],
    ['sv3','Warum hast du dieses statistische Verfahren gewählt?','Why did you choose this statistical method?','¿Por qué elegiste este procedimiento estadístico?'],
    ['sv4','Kannst du von Ursache und Wirkung sprechen oder nur von einem Zusammenhang?','Can you speak of cause and effect or only of a correlation?','¿Puedes hablar de causa y efecto o solo de correlación?']
  ],
  qual:[
    ['ql1','Warum hast du genau so viele Interviews geführt?','Why did you conduct exactly this number of interviews?','¿Por qué hiciste exactamente ese número de entrevistas?'],
    ['ql2','Wie hast du die Interviews ausgewertet?','How did you analyse the interviews?','¿Cómo analizaste las entrevistas?'],
    ['ql3','Welche Gütekriterien hast du beachtet?','Which quality criteria did you follow?','¿Qué criterios de calidad tuviste en cuenta?'],
    ['ql4','Wie bist du mit deiner eigenen Sichtweise und möglichen Verzerrungen umgegangen?','How did you deal with your own perspective and possible bias?','¿Cómo manejaste tu propia perspectiva y posibles sesgos?']
  ],
  exp:[
    ['ex1','Wie hast du die Teilnehmenden den Gruppen zugeteilt?','How did you assign participants to groups?','¿Cómo asignaste a los participantes a los grupos?'],
    ['ex2','Welche Störvariablen könnten dein Ergebnis beeinflusst haben?','Which confounding variables could have affected your result?','¿Qué variables de confusión podrían haber influido en tu resultado?'],
    ['ex3','Wie realistisch ist dein Versuchsaufbau? Lassen sich die Ergebnisse übertragen?','How realistic is your setup? Can the results be generalised?','¿Qué tan realista es tu diseño? ¿Se pueden generalizar los resultados?']
  ],
  case:[
    ['cs1','Warum hast du genau diesen Fall gewählt?','Why did you choose exactly this case?','¿Por qué elegiste exactamente este caso?'],
    ['cs2','Inwiefern lassen sich deine Ergebnisse auf andere Fälle übertragen?','To what extent can your results be transferred to other cases?','¿En qué medida se pueden trasladar tus resultados a otros casos?'],
    ['cs3','Welche Datenquellen hast du kombiniert, und warum?','Which data sources did you combine, and why?','¿Qué fuentes de datos combinaste y por qué?']
  ],
  data:[
    ['dt1','Woher stammen deine Daten, und wie zuverlässig sind sie?','Where does your data come from, and how reliable is it?','¿De dónde provienen tus datos y qué tan fiables son?'],
    ['dt2','Wie bist du mit fehlenden oder auffälligen Werten umgegangen?','How did you handle missing or unusual values?','¿Cómo trataste los valores faltantes o atípicos?'],
    ['dt3','Warum hast du dieses Modell gewählt?','Why did you choose this model?','¿Por qué elegiste este modelo?']
  ],
  review:[
    ['rv1','Wie sah deine Suchstrategie aus?','What was your search strategy?','¿Cuál fue tu estrategia de búsqueda?'],
    ['rv2','Nach welchen Kriterien hast du Studien ein- und ausgeschlossen?','Which criteria did you use to include and exclude studies?','¿Con qué criterios incluiste y excluiste estudios?'],
    ['rv3','Wie hast du die Qualität der Studien bewertet?','How did you assess the quality of the studies?','¿Cómo evaluaste la calidad de los estudios?']
  ]
};

function hasDef(){ return !!thesis && (thesis.defense===true || (thesis.defense==null && thesis.type!=='ha')); }
function phVis(i){ return !PHASES[i].def || hasDef(); }
function counts(x){ return !x.opt && (x.ph!==4 || hasDef()); }
function defData(){
  const d = thesis.def = thesis.def || {};
  d.talk = d.talk || 15; d.qa = d.qa || 15; d.mode = d.mode || 'site';
  d.msg = d.msg || {}; d.qs = d.qs || {}; d.own = d.own || []; d.runs = d.runs || []; d.key = d.key || {};
  return d;
}
function methodName(){ const m = METHODS.find(x=>x.id===thesis.method); return m ? tx(m.t) : ''; }
function mmss(sec){ sec = Math.max(0, Math.round(sec)); return Math.floor(sec/60) + ':' + String(sec%60).padStart(2,'0'); }
function copyText(txt){ try{ navigator.clipboard && navigator.clipboard.writeText(txt); }catch(e){} toast(t('t_copied')); }

/* --- Termin und Ablauf --- */
TOOLS.defFmt = ()=>{
  const d = defData(), td = today0();
  let left = '';
  if(thesis.defDate){ const n = daysBetween(td, dParse(thesis.defDate)); left = n > 0 ? t('df_left',{n}) : n === 0 ? t('df_left0') : t('df_past',{d:dFmt(dParse(thesis.defDate), true)}); }
  const seg = (k, vals, lbl)=>`<div class="seg">${vals.map(v=>`<button class="${d[k]===v?'on':''}" onclick="defSet('${k}',${typeof v==='number'?v:`'${v}'`})">${lbl(v)}</button>`).join('')}</div>`;
  return `<h2>${t('df_set_h')}</h2><div class="card">
    <label class="fld"><span>${t('df_date')}</span><input class="th-in" type="date" value="${thesis.defDate||''}" onchange="defDate(this.value)" style="max-width:210px"></label>
    ${left ? `<p class="hint" style="margin:-6px 0 14px">${left}</p>` : ''}
    <div class="fld"><span>${t('df_talk')}</span>${seg('talk',[10,15,20,30],v=>t('df_min',{n:v}))}</div>
    <div class="fld"><span>${t('df_qa')}</span>${seg('qa',[10,15,20,30],v=>t('df_min',{n:v}))}</div>
    <div class="fld" style="margin:0"><span>${t('df_mode')}</span>${seg('mode',['site','online'],v=>t(v==='site'?'df_site':'df_online'))}</div>
  </div>
  <p style="margin:-4px 0 4px"><button class="linkbtn" onclick="defOff()">${t('df_none')}</button></p>
  <p class="hint" style="margin:0 0 8px">${t('df_none_hint')}</p>`;
};
function defSet(k, v){ defData()[k] = v; saveThesis(); renderTask(); }
function defDate(v){ thesis.defDate = v || ''; saveThesis(); renderTask(); renderThesisNav(); }
function defOff(){ thesis.defense = false; saveThesis(); toast(t('t_def_off')); goPhase(3); }

/* --- Vortrag aus der eigenen Thesis --- */
function talkSecs(){
  const d = defData(), m = methodName();
  const S = [['intro',.10,t('sp_intro')],['q',.10,thesis.question ? '„'+thesis.question+'“' : t('sp_q0')],['theo',.15,t('sp_theo')],
             ['meth',.20,m ? t('sp_meth',{m}) : t('sp_meth0')],['res',.30,t('sp_res')],['end',.15,t('sp_end')]];
  return S.map(([k,w,p])=>{ const min = Math.round(d.talk * w * 2) / 2; return {k, min, sec:min*60, name:t('sec_'+k), prompt:p, slides:Math.max(1, Math.round(min/1.5)), msg:d.msg[k]||''}; });
}
TOOLS.defTalk = ()=>{
  const d = defData(), S = talkSecs();
  return `<h2>${t('df_out_h',{n:d.talk})}</h2><p class="hint" style="margin:-4px 0 10px">${t('df_out_p')}</p>
  <div class="card" style="padding:4px 14px">${S.map((s,i)=>`<div class="tsec">
      <div class="tsh"><span class="tsn">${i+1}</span><b>${esc(s.name)}</b><span class="tsm">${fmtMin(s.min)} · ${s.slides===1?t('df_slides1'):t('df_slides',{n:s.slides})}</span></div>
      <p class="tsp">${esc(s.prompt)}</p>
      <input class="th-in" maxlength="200" value="${esc(s.msg)}" placeholder="${esc(t('df_msg_ph'))}" oninput="defMsg('${s.k}',this.value)"></div>`).join('')}</div>
  <p class="hint" style="margin:-4px 0 10px">${t('df_title_slide')}</p>
  <div class="btnrow" style="margin:0 0 6px"><button class="sbtn" onclick="defCopyTalk()">${t('df_copy')}</button></div>`;
};
function fmtMin(m){ return t('df_min',{n:String(m).replace('.', L==='en'?'.':',')}); }
function defMsg(k, v){ defData().msg[k] = v; saveThesis(); }
function defCopyTalk(){
  const d = defData();
  copyText(t('df_out_h',{n:d.talk}) + '\n\n' + talkSecs().map((s,i)=>`${i+1}. ${s.name} (${fmtMin(s.min)})\n   ${s.msg || s.prompt}`).join('\n'));
}

/* --- Fragentraining: Liste, Karten, Simulation --- */
let dqMode = 'list', dqQueue = [], dqPos = 0, dqShow = false, dqLeft = 60, dqFilter = 'all';
function dqList(){
  const d = defData(), m = methodName(), col = {de:1, en:2, es:3}[L] || 1;
  const pick = arr=>arr.map(r=>({id:r[0], q:(m || r[0]!=='g5') ? r[col].split('{m}').join(m) : t('dq_g5_0')}));
  return [...pick(DQ_BANK.g), ...pick(DQ_BANK[thesis.method] || []), ...d.own.map((q,i)=>({id:'o'+i, q, own:true}))];
}
function dqStat(list){ const qs = defData().qs; let s=0, u=0; list.forEach(x=>{ const v = (qs[x.id]||{}).s; if(v===2) s++; else if(v===1) u++; }); return {n:list.length, s, u, o:list.length-s-u}; }
function dqS(id){ return (defData().qs[id]||{}).s || 0; }
TOOLS.defQs = ()=>{
  const list = dqList(), st = dqStat(list);
  const head = `<h2>${t('dq_h')}</h2><div class="card">
    <p style="margin:0 0 8px;font-size:14px">${t('dq_stat',st)}</p>
    <div class="pbar dqbar"><i class="s" style="width:${pct(st.s,st.n)}%"></i><i class="u" style="width:${pct(st.u,st.n)}%"></i></div>
    ${dqMode==='list' ? `<div class="btnrow" style="margin:12px 0 0"><button class="sbtn pri" onclick="dqStart('card')">${t('dq_card')}</button><button class="sbtn" onclick="dqStart('mock')">${t('dq_mock')} · ${t('dq_mock_s')}</button></div>` : ''}
    ${!thesis.method ? `<p class="hint" style="margin:10px 0 0">${t('dq_m_hint')}</p>` : ''}</div>`;
  if(dqMode==='card' || dqMode==='mock') return head + dqRun(list);
  if(dqMode==='sum') return head + dqSummary(list);
  const f = dqFilter, shown = list.filter(x=>f==='all' || (f==='s' && dqS(x.id)===2) || (f==='u' && dqS(x.id)===1) || (f==='o' && !dqS(x.id)));
  return head + `<div class="seg" style="margin:0 0 8px">${[['all','dq_all'],['u','dq_lbl_u'],['o','dq_lbl_o'],['s','dq_lbl_s']].map(([k,l])=>`<button class="${f===k?'on':''}" onclick="dqFilter='${k}';renderTask()">${t(l)}</button>`).join('')}</div>
  <div class="card" style="padding:2px 12px">${shown.map(x=>dqRow(x)).join('')}</div>
  <form class="hsrow" style="margin:0 0 8px" onsubmit="event.preventDefault();dqAdd()"><input id="dqNew" class="th-in" maxlength="200" placeholder="${esc(t('dq_add_ph'))}"><button class="btn primary" type="submit">${t('dq_add')}</button></form>`;
};
function dqRow(x){
  const s = dqS(x.id), a = (defData().qs[x.id]||{}).a || '';
  return `<details class="dqr"><summary><span class="dqd s${s}" title="${esc(t(['dq_lbl_o','dq_lbl_u','dq_lbl_s'][s]))}"></span><span class="dqq">${esc(x.q)}${x.own?`<span class="opt">${t('dq_own')}</span>`:''}</span></summary>
    <textarea class="th-in dqa" placeholder="${esc(t('dq_notes_ph'))}" oninput="dqNote('${x.id}',this.value)">${esc(a)}</textarea>
    <div class="btnrow" style="margin:8px 0 10px"><button class="sbtn ${s===2?'pri':''}" onclick="dqMark('${x.id}',2)">✓ ${t('dq_sure')}</button><button class="sbtn ${s===1?'pri':''}" onclick="dqMark('${x.id}',1)">${t('dq_unsure')}</button>${x.own?`<button class="sbtn x" onclick="dqDel(${x.id.slice(1)})" aria-label="${esc(t('watch_remove'))}">✕</button>`:''}</div></details>`;
}
function dqStart(mode){
  const list = dqList();
  const order = x=>({1:0, 0:1, 2:2})[dqS(x.id)];
  let q = list.slice().sort(()=>Math.random()-.5).sort((a,b)=>order(a)-order(b));
  if(mode==='mock'){ const pri = q.filter(x=>dqS(x.id)!==2), rest = q.filter(x=>dqS(x.id)===2); q = [...pri.slice(0,5), ...rest].slice(0,5).sort(()=>Math.random()-.5); }
  dqMode = mode; dqQueue = q.map(x=>x.id); dqPos = 0; dqShow = false; dqLeft = 60; renderTask();
}
function dqRun(list){
  const x = list.find(y=>y.id===dqQueue[dqPos]); if(!x){ dqMode = 'list'; return ''; }
  const a = (defData().qs[x.id]||{}).a || '', mock = dqMode==='mock';
  return `<div class="card dqcard">
    <div class="dqtop"><span>${t('dq_of',{i:dqPos+1, n:dqQueue.length})}</span>${mock ? `<span id="dqT" class="dqt ${dqLeft<=10?'low':''}">${mmss(dqLeft)}</span>` : ''}</div>
    <p class="dqbig">${esc(x.q)}</p>
    ${mock ? `<p id="dqUp" class="hint warn" style="margin:0 0 10px;${dqLeft>0?'display:none':''}">${t('dq_timeup')}</p>
      <div class="btnrow" style="margin:0"><button class="btn primary" onclick="dqNext()">${dqPos+1<dqQueue.length?t('dq_next'):t('dq_end')}</button></div>`
    : `${dqShow ? `<textarea class="th-in dqa" placeholder="${esc(t('dq_notes_ph'))}" oninput="dqNote('${x.id}',this.value)">${esc(a)}</textarea>` : `<button class="linkbtn" onclick="dqShow=true;renderTask()">${t('dq_show')} ›</button>`}
      <div class="btnrow" style="margin:12px 0 0"><button class="sbtn" onclick="dqAnswer(1)">${t('dq_unsure')}</button><button class="sbtn pri" onclick="dqAnswer(2)">✓ ${t('dq_sure')}</button></div>`}
    <p style="margin:12px 0 0"><button class="linkbtn" onclick="dqMode='${mock?'sum':'list'}';${mock?'':'dqToast();'}renderTask()">${t('dq_end')}</button></p></div>`;
}
function dqSummary(list){
  const ids = dqQueue.slice(0, Math.max(dqPos, 1));
  return `<div class="card"><p style="margin:0 0 8px;font-weight:600">${t('dq_mock_done')}</p>${ids.map(id=>{ const x = list.find(y=>y.id===id); if(!x) return ''; const s = dqS(id);
    return `<div class="dqsum"><span class="dqq">${esc(x.q)}</span><span class="btnrow" style="margin:0;flex:none"><button class="sbtn ${s===1?'pri':''}" onclick="dqMark('${id}',1)">${t('dq_unsure')}</button><button class="sbtn ${s===2?'pri':''}" onclick="dqMark('${id}',2)">✓</button></span></div>`; }).join('')}
    <p style="margin:12px 0 0"><button class="linkbtn" onclick="dqMode='list';renderTask()">${t('dq_back')} ›</button></p></div>`;
}
function dqAnswer(s){ dqMark(dqQueue[dqPos], s, true); dqShow = false; dqPos++; if(dqPos >= dqQueue.length){ dqMode = 'list'; dqToast(); } renderTask(); }
function dqToast(){ if(dqPos) toast(t('dq_round',{n:dqPos})); }
function dqNext(){ dqPos++; dqLeft = 60; if(dqPos >= dqQueue.length){ dqMode = 'sum'; defData().mocks = (defData().mocks||0) + 1; saveThesis(); } renderTask(); }
function dqMark(id, s, quiet){ const q = defData().qs; q[id] = Object.assign(q[id]||{}, {s}); saveThesis(); if(!quiet) renderTask(); }
function dqNote(id, v){ const q = defData().qs; q[id] = Object.assign(q[id]||{}, {a:v}); saveThesis(); }
function dqAdd(){ const el = document.getElementById('dqNew'), v = (el?.value||'').replace(/\s+/g,' ').trim(); if(!v) return; defData().own.push(v); saveThesis(); dqFilter = 'all'; renderTask(); }
function dqDel(i){ const d = defData(); d.own.splice(i, 1); const qs = {}; Object.keys(d.qs).forEach(k=>{ if(k[0]!=='o') qs[k] = d.qs[k]; else { const n = +k.slice(1); if(n < i) qs[k] = d.qs[k]; else if(n > i) qs['o'+(n-1)] = d.qs[k]; } }); d.qs = qs; saveThesis(); renderTask(); }

/* --- Probelauf mit Uhr --- */
let rr = {on:false, i:0, acc:[], t0:0};
function rrNow(){ const S = talkSecs(); const a = rr.acc.slice(); while(a.length < S.length) a.push(0); if(rr.on) a[rr.i] += (Date.now() - rr.t0) / 1000; return {S, a}; }
TOOLS.defRun = ()=>{
  const d = defData(), {S, a} = rrNow(), s = S[rr.i], tot = a.reduce((x,y)=>x+y, 0), started = tot > 0 || rr.on;
  const runs = d.runs.slice(-5).reverse();
  return `<h2>${t('rr_h')}</h2><div class="card rrbox">
    <p class="rrsec">${t('rr_sec',{i:rr.i+1, n:S.length})} · <b>${esc(s.name)}</b></p>
    ${s.msg ? `<p class="rrmsg">${esc(s.msg)}</p>` : `<p class="rrmsg muted">${esc(s.prompt)}</p>`}
    <p class="rrclock"><span id="rrSec" class="${a[rr.i] > s.sec ? 'over' : ''}">${mmss(a[rr.i])}</span><small> / ${mmss(s.sec)}</small></p>
    <div class="pbar"><i id="rrBar" style="width:${pct(a[rr.i], s.sec)}%"></i></div>
    <p class="rrtot" id="rrTot">${t('rr_total',{a:mmss(tot), b:mmss(d.talk*60)})}</p>
    <div class="rrsegs">${S.map((x,i)=>`<i class="${i<rr.i?'done':i===rr.i?'now':''} ${a[i] > x.sec ? 'over' : ''}" style="flex:${x.sec} 1 0" title="${esc(x.name)}"></i>`).join('')}</div>
    <div class="btnrow" style="margin:12px 0 0">
      <button class="sbtn pri" onclick="rrToggle()">${rr.on ? t('rr_pause') : started ? t('rr_go_on') : t('rr_start')}</button>
      ${rr.i < S.length-1 ? `<button class="sbtn" onclick="rrNext()" ${started?'':'disabled'}>${t('rr_next')} ›</button>` : ''}
      <button class="sbtn" onclick="rrFinish()" ${started?'':'disabled'}>${t('rr_finish')}</button>
      ${started ? `<button class="sbtn x" onclick="rrReset()">${t('rr_reset')}</button>` : ''}</div>
    <p class="hint" style="margin:10px 0 0">${t('rr_tip')}</p></div>
  <h2>${t('rr_hist')}</h2><div class="card" style="padding:4px 14px">${runs.length ? runs.map(r=>{ const diff = r.s - r.p;
    return `<div class="rrrow"><span>${new Date(r.d).toLocaleDateString(L,{day:'numeric', month:'short'})} · ${new Date(r.d).toLocaleTimeString(L,{hour:'2-digit', minute:'2-digit'})}</span><b>${mmss(r.s)}</b><span class="${Math.abs(diff)<=30?'ok':diff>0?'late':''}">${Math.abs(diff)<=30 ? '✓ '+t('rr_ok') : diff>0 ? t('rr_long',{t:mmss(diff)}) : t('rr_short',{t:mmss(-diff)})}</span></div>`; }).join('')
    : `<p class="hint" style="margin:8px 0">${t('rr_none')}</p>`}</div>`;
};
function rrPause(){ if(rr.on){ rr.acc = rrNow().a; rr.on = false; } }
function rrToggle(){ if(rr.on) rrPause(); else { rr.acc = rrNow().a; rr.on = true; rr.t0 = Date.now(); } renderTask(); }
function rrNext(){ const on = rr.on; rrPause(); rr.i = Math.min(rr.i+1, talkSecs().length-1); if(on){ rr.on = true; rr.t0 = Date.now(); } renderTask(); }
function rrFinish(){
  rrPause(); const d = defData(), tot = Math.round(rr.acc.reduce((x,y)=>x+y, 0));
  if(tot > 0){ d.runs.push({d:Date.now(), s:tot, p:d.talk*60}); saveThesis(); toast(t('t_rr_saved')); }
  rr = {on:false, i:0, acc:[], t0:0}; renderTask();
}
function rrReset(){ rr = {on:false, i:0, acc:[], t0:0}; renderTask(); }

/* --- Uhr für Simulation und Probelauf --- */
let defTick = null;
function defStopTick(){ if(defTick){ clearInterval(defTick); defTick = null; } }
function defAfterRender(){
  defStopTick();
  if(curTask==='def_qs' && dqMode==='mock'){
    defTick = setInterval(()=>{
      if(dqLeft > 0) dqLeft--;
      const el = document.getElementById('dqT'); if(!el){ defStopTick(); return; }
      el.textContent = mmss(dqLeft); el.classList.toggle('low', dqLeft<=10);
      if(dqLeft===0){ const up = document.getElementById('dqUp'); if(up) up.style.display = ''; defStopTick(); }
    }, 1000);
  }
  if(curTask==='def_run' && rr.on){
    defTick = setInterval(()=>{
      const el = document.getElementById('rrSec'); if(!el){ defStopTick(); return; }
      const {S, a} = rrNow(), s = S[rr.i], tot = a.reduce((x,y)=>x+y, 0);
      el.textContent = mmss(a[rr.i]); el.classList.toggle('over', a[rr.i] > s.sec);
      document.getElementById('rrBar').style.width = pct(a[rr.i], s.sec) + '%';
      document.getElementById('rrTot').textContent = t('rr_total',{a:mmss(tot), b:mmss(defData().talk*60)});
    }, 250);
  }
}
const _renderTaskDef = renderTask;
renderTask = function(){ defStopTick(); _renderTaskDef(); defAfterRender(); };
const _openTaskDef = openTask;
openTask = function(id){ if(id!==curTask){ dqMode = 'list'; rrPause(); } _openTaskDef(id); };
const _onShowDef = thesisOnShow;
thesisOnShow = function(id){ if(id!=='task'){ defStopTick(); rrPause(); } _onShowDef(id); };

/* --- Spickzettel: Kernquellen --- */
function srcKey(x){ return x.doi ? 'doi:'+String(x.doi).toLowerCase() : 't:'+normText(x.title); }
TOOLS.defKey = ()=>{
  const d = defData(), list = allSaved();
  if(!list.length) return `<h2>${t('dk_h')}</h2><div class="card soft"><p class="small muted" style="margin:0 0 12px">${t('dk_empty')}</p><button class="sbtn pri" onclick="newSearch()">${t('lt_new')}</button></div>`;
  const n = list.filter(({x})=>srcKey(x) in d.key).length;
  return `<h2>${t('dk_h')}</h2><p class="hint" style="margin:-4px 0 10px">${t('dk_p')}</p>
  <div class="card" style="padding:2px 14px">${list.map(({x},i)=>{ const k = srcKey(x), on = k in d.key;
    return `<div class="dkrow ${on?'on':''}"><button class="dkstar" onclick="dkToggle(${i})" aria-pressed="${on}" aria-label="${esc(t('dk_h'))}">${on?'★':'☆'}</button><div style="flex:1;min-width:0">
      <div class="lc">${esc(apaCitation(x))}</div>${on ? `<input class="th-in" style="margin-top:6px" maxlength="160" value="${esc(d.key[k]||'')}" placeholder="${esc(t('dk_note_ph'))}" oninput="dkNote(${i},this.value)">` : ''}</div></div>`; }).join('')}</div>
  ${n ? `<div class="btnrow" style="margin:0 0 6px"><button class="sbtn" onclick="dkCopy()">${t('dk_copy')}</button></div>` : ''}`;
};
function dkK(i){ const o = allSaved()[i]; return o ? srcKey(o.x) : null; }
function dkToggle(i){ const k = dkK(i), d = defData(); if(k==null) return; if(k in d.key) delete d.key[k]; else { if(Object.keys(d.key).length >= 5){ toast(t('dk_max')); return; } d.key[k] = ''; } saveThesis(); renderTask(); }
function dkNote(i, v){ const k = dkK(i); if(k==null) return; defData().key[k] = v; saveThesis(); }
function dkCopy(){ const d = defData(); copyText(allSaved().filter(({x})=>srcKey(x) in d.key).map(({x})=>'• ' + apaCitation(x) + (d.key[srcKey(x)] ? '\n  → ' + d.key[srcKey(x)] : '')).join('\n')); }

/* ===================== Konfetti bei der Abgabe ===================== */
Object.assign(STR.de, {cf_h:'Geschafft! Deine Arbeit ist abgegeben.', cf_p:'Jetzt kurz durchatmen. Du hast etwas Großes fertiggestellt.', cf_def:'Weiter zur Verteidigung', cf_ok:'Schließen'});
Object.assign(STR.en, {cf_h:'You did it! Your thesis is submitted.', cf_p:'Take a breath. You have finished something big.', cf_def:'On to the defence', cf_ok:'Close'});
Object.assign(STR.es, {cf_h:'¡Lo lograste! Tu trabajo está entregado.', cf_p:'Respira un momento. Has terminado algo grande.', cf_def:'Ir a la defensa', cf_ok:'Cerrar'});
function confettiBurst(){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas'), dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.className = 'cfcv'; document.body.appendChild(cv);
  const W = innerWidth, H = innerHeight; cv.width = W*dpr; cv.height = H*dpr;
  const g = cv.getContext('2d'); g.scale(dpr, dpr);
  const cols = ['#24476b','#2f6b3a','#d9a441','#e2725b','#6fa8dc','#9b6fc4','#f2c94c'];
  const P = [];
  const shoot = (x, y, ang, n)=>{ for(let i=0;i<n;i++){ const a = ang + (Math.random()-.5)*1.1, v = 9 + Math.random()*9;
    P.push({x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, w:6+Math.random()*6, h:8+Math.random()*8, r:Math.random()*6.3, vr:(Math.random()-.5)*.35, c:cols[i%cols.length], f:Math.random()*6.3, round:Math.random()<.25}); } };
  shoot(0, H*.85, -Math.PI/3, 90); shoot(W, H*.85, -Math.PI*2/3, 90);
  setTimeout(()=>shoot(W/2, H*.35, -Math.PI/2, 70), 250);
  const t0 = performance.now();
  setTimeout(()=>cv.remove(), 4600);
  (function frame(now){
    const el = now - t0; g.clearRect(0, 0, W, H);
    P.forEach(p=>{ p.vy += .32; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.f += .15;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, Math.min(1, (4200 - el) / 800)); g.fillStyle = p.c;
      if(p.round){ g.beginPath(); g.arc(0, 0, p.w/2, 0, 6.3); g.fill(); } else g.fillRect(-p.w/2, -p.h/2*Math.abs(Math.cos(p.f)), p.w, p.h*Math.abs(Math.cos(p.f)));
      g.restore(); });
    if(el < 4200) requestAnimationFrame(frame); else cv.remove();
  })(t0);
}
function celebrate(){
  confettiBurst();
  document.querySelector('.cfbox')?.remove();
  const d = document.createElement('div'); d.className = 'cfbox'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  d.innerHTML = `<div class="cfcard"><div class="cfic" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div>
    <p class="cfh">${t('cf_h')}</p><p class="cfp">${t('cf_p')}</p>
    <div class="btnrow" style="margin:16px 0 0;justify-content:center">${hasDef() ? `<button class="btn primary" onclick="cfClose();goPhase(4)">${t('cf_def')}</button>` : ''}<button class="btn ${hasDef()?'ghost':'primary'}" onclick="cfClose()">${t('cf_ok')}</button></div></div>`;
  d.addEventListener('click', e=>{ if(e.target===d) cfClose(); });
  document.body.appendChild(d);
  d.querySelector('button')?.focus();
}
function cfClose(){ document.querySelector('.cfbox')?.remove(); }

/* ===== Schritt erledigt: kleiner Funkenregen statt Meldung (v5) ===== */
function stepSpark(src){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let x = innerWidth / 2, y = innerHeight * .6;
  const el = src && src.currentTarget ? src.currentTarget : (src && src.getBoundingClientRect ? src : document.activeElement);
  if(src && src.clientX){ x = src.clientX; y = src.clientY; }
  else if(el && el !== document.body && el.getBoundingClientRect){ const r = el.getBoundingClientRect(); if(r.width){ x = r.left + Math.min(r.width / 2, 40); y = r.top + r.height / 2; } }
  const cv = document.createElement('canvas'), dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.className = 'cfcv'; document.body.appendChild(cv);
  const W = innerWidth, H = innerHeight; cv.width = W*dpr; cv.height = H*dpr;
  const g = cv.getContext('2d'); g.scale(dpr, dpr);
  const cols = ['#24476b','#2f6f9f','#1f8a7a','#5cc2b0','#d9a441','#8fb3d9'];
  const P = [];
  for(let i=0;i<26;i++){ const a = Math.random()*Math.PI*2, v = 2.5 + Math.random()*4.5;
    P.push({x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v - 2.2, s:3 + Math.random()*4, r:Math.random()*6.3, vr:(Math.random()-.5)*.4, c:cols[i%cols.length], round:Math.random()<.45}); }
  const t0 = performance.now(), D = 1000;
  (function frame(now){
    const el2 = now - t0; g.clearRect(0, 0, W, H);
    P.forEach(p=>{ p.vy += .2; p.vx *= .96; p.vy *= .96; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, 1 - el2 / D); g.fillStyle = p.c;
      if(p.round){ g.beginPath(); g.arc(0, 0, p.s/2, 0, 6.3); g.fill(); } else g.fillRect(-p.s/2, -p.s, p.s, p.s*2);
      g.restore(); });
    if(el2 < D) requestAnimationFrame(frame); else cv.remove();
  })(t0);
}

/* ===== Verteidigung geschafft: Konfetti und Glückwunsch (v5) ===== */
Object.assign(STR.de, {cfd_h:'Geschafft! Du hast deine Thesis verteidigt.', cfd_p:'Herzlichen Glückwunsch! Damit ist deine Abschlussarbeit komplett abgeschlossen. Feier das!'});
Object.assign(STR.en, {cfd_h:'You did it! You defended your thesis.', cfd_p:'Congratulations! Your thesis is now completely finished. Time to celebrate!'});
Object.assign(STR.es, {cfd_h:'¡Lo lograste! Has defendido tu trabajo.', cfd_p:'¡Enhorabuena! Tu trabajo final está completamente terminado. ¡A celebrarlo!'});
function defDone(){ return !!thesis && hasDef() && phaseTasks(4).filter(counts).every(isDone); }
function celebrateDef(){
  confettiBurst(); setTimeout(confettiBurst, 900);
  document.querySelector('.cfbox')?.remove();
  const d = document.createElement('div'); d.className = 'cfbox'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  d.innerHTML = `<div class="cfcard"><div class="cfic" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v5"/></svg></div>
    <p class="cfh">${t('cfd_h')}</p><p class="cfp">${t('cfd_p')}</p>
    <div class="btnrow" style="margin:16px 0 0;justify-content:center"><button class="btn primary" onclick="cfClose()">${t('cf_ok')}</button></div></div>`;
  d.addEventListener('click', e=>{ if(e.target===d) cfClose(); });
  document.body.appendChild(d);
  d.querySelector('button')?.focus();
}
document.addEventListener('keydown', e=>{ if(e.key==='Escape') cfClose(); });
// Auslöser: „Abgeben“ wird erledigt (Haken oder komplette Checkliste)
const _toggleTaskCf = toggleTask;
toggleTask = function(id, ev){ const was = !!thesis.done.submit, wasD = defDone(); _toggleTaskCf(id, ev); if(!was && thesis.done.submit) celebrate(); else if(!wasD && defDone()) celebrateDef(); };
const _clSetCf = clSet;
clSet = function(id, k, el){ const was = !!thesis.done.submit, wasD = defDone(); _clSetCf(id, k, el); if(!was && thesis.done.submit) celebrate(); else if(!wasD && defDone()) celebrateDef(); };

/* ===================== Arbeit prüfen: Datei hochladen, Prüfung mit festen Regeln ===================== */
Object.assign(STR.de, {
  rv_h:'KI-Check deiner Arbeit', rv_beta:'Beta', rv_p:'Lade deine Arbeit hoch. Sie wird nur in deinem Browser gelesen und verlässt dein Gerät nicht.',
  rv_drop:'Datei hierher ziehen oder auswählen', rv_types:'PDF, Word (.docx) oder Text (.txt)', rv_pick:'Datei auswählen',
  rv_busy:'Deine Arbeit wird geprüft …', rv_s1:'Text auslesen', rv_s2:'Gliederung erkennen', rv_s3:'Zitate und Literaturverzeichnis abgleichen', rv_s4:'Stil prüfen',
  rv_err:'Die Datei konnte nicht gelesen werden. Versuch es mit einer anderen Datei oder als .docx.', rv_err_type:'Dieses Format wird nicht unterstützt. Bitte PDF, .docx oder .txt.', rv_err_empty:'In der Datei wurde kaum Text gefunden. Bei eingescannten PDFs geht das leider nicht.',
  rv_rep:'Prüfbericht', rv_file:'{f} · {n} Wörter · geprüft am {d}', rv_sum:'{ok} in Ordnung · {w} Hinweise', rv_again:'Neue Version prüfen',
  rv_rules:'Diese Version prüft mit festen Regeln: Umfang, Aufbau, Zitate und Stil. Eine inhaltliche Bewertung durch KI ist in Vorbereitung.',
  rc_len:'Umfang', rc_len_ok:'{n} Wörter im Text. Das passt zu deinem Ziel von etwa {g} Wörtern.', rc_len_lo:'{n} Wörter im Text. Dein Ziel sind etwa {g}. Es fehlen noch rund {d}.', rc_len_hi:'{n} Wörter im Text. Das sind rund {d} mehr als dein Ziel von {g}. Prüf, ob deine Prüfungsordnung eine Obergrenze hat.',
  rc_len_note:'Ohne Literaturverzeichnis gezählt.',
  rc_str:'Aufbau', rc_str_ok:'Einleitung, Fazit und Literaturverzeichnis gefunden.', rc_str_miss:'Nicht gefunden: {l}. Prüf, ob die Überschriften eindeutig benannt sind.', rc_str_h:'Erkannte Überschriften',
  rc_intro:'Einleitung', rc_concl:'Fazit oder Schluss', rc_refs:'Literaturverzeichnis',
  rc_q:'Forschungsfrage', rc_q_none:'Du hast in PaperScout noch keine Forschungsfrage eingetragen. Dann kann nicht geprüft werden, ob Einleitung und Fazit sie aufgreifen.', rc_q_ok:'Die Kernbegriffe deiner Forschungsfrage kommen in Einleitung und Fazit vor.', rc_q_part:'Diese Kernbegriffe deiner Frage fehlen im {s}: {l}. Greif die Frage dort ausdrücklich auf.', rc_q_nosec:'Einleitung oder Fazit wurden nicht erkannt. Deshalb konnte nicht geprüft werden, ob die Frage dort vorkommt.',
  rc_cit:'Zitate und Literaturverzeichnis', rc_cit_ok:'{c} Zitate im Text, {r} Einträge im Verzeichnis. Jedes geprüfte Zitat hat einen passenden Eintrag.', rc_cit_miss:'{m} von {c} Zitaten haben keinen passenden Eintrag im Verzeichnis.', rc_cit_unused:'{u} Einträge im Verzeichnis werden im Text anscheinend nicht zitiert.', rc_cit_unused1:'1 Eintrag im Verzeichnis wird im Text anscheinend nicht zitiert.', rc_cit_none:'Im Text wurden keine Zitate im Format (Autor, Jahr) oder [1] erkannt.', rc_cit_norefs:'Kein Literaturverzeichnis gefunden. Dann können Zitate nicht abgeglichen werden.', rc_cit_num:'{c} Zitate im Zahlenformat, {r} Einträge im Verzeichnis.', rc_cit_num_bad:'Im Text wird bis Nummer {m} zitiert, das Verzeichnis hat aber nur {r} Einträge.',
  rc_miss_l:'Ohne Eintrag', rc_unused_l:'Nicht zitiert',
  rc_sent:'Satzlänge', rc_sent_ok:'Im Schnitt {a} Wörter pro Satz. Gut lesbar.', rc_sent_long:'{n} Sätze haben mehr als 35 Wörter (Schnitt {a}). Teil sie auf, dann liest sich der Text leichter.', rc_sent_l:'Die längsten Sätze',
  rc_fill:'Füllwörter und Umgangssprache', rc_fill_ok:'Kaum Füllwörter gefunden.', rc_fill_w:'{n} Füllwörter gefunden. Streich sie oder ersetze sie durch genauere Wörter.',
  rc_ich:'Ich-Form', rc_ich_ok:'Keine Ich-Form gefunden.', rc_ich_few:'Nur {n}-mal Ich-Form gefunden. Prüf, ob das an diesen Stellen gewollt ist.', rc_ich_w:'{n}-mal Ich-Form gefunden. Prüf, ob deine Fakultät das erlaubt.',
  rv_ai_h:'Inhaltliches Feedback durch KI', rv_soon:'Bald verfügbar', rv_ai_p:'Hier bewertet künftig eine KI deine Arbeit inhaltlich und schlägt konkrete Verbesserungen vor.',
  ai_1:'Roter Faden zwischen den Kapiteln', ai_2:'Wird die Forschungsfrage im Fazit beantwortet?', ai_3:'Argumentation und Belege', ai_4:'Wissenschaftlicher Schreibstil',
  rv_last:'Letzte Prüfung: {f} am {d}'
});
Object.assign(STR.en, {
  rv_h:'AI check of your thesis', rv_beta:'Beta', rv_p:'Upload your thesis. It is only read in your browser and never leaves your device.',
  rv_drop:'Drag a file here or choose one', rv_types:'PDF, Word (.docx) or text (.txt)', rv_pick:'Choose file',
  rv_busy:'Checking your thesis …', rv_s1:'Reading the text', rv_s2:'Detecting the structure', rv_s3:'Matching citations and references', rv_s4:'Checking the style',
  rv_err:'The file could not be read. Try another file or save it as .docx.', rv_err_type:'This format is not supported. Please use PDF, .docx or .txt.', rv_err_empty:'Hardly any text was found in the file. Scanned PDFs unfortunately don’t work.',
  rv_rep:'Check report', rv_file:'{f} · {n} words · checked on {d}', rv_sum:'{ok} fine · {w} notes', rv_again:'Check a new version',
  rv_rules:'This version checks with fixed rules: length, structure, citations and style. A content review by AI is in preparation.',
  rc_len:'Length', rc_len_ok:'{n} words in the text. That fits your goal of about {g} words.', rc_len_lo:'{n} words in the text. Your goal is about {g}. Around {d} are still missing.', rc_len_hi:'{n} words in the text. That is about {d} more than your goal of {g}. Check whether your regulations set a maximum.',
  rc_len_note:'Counted without the reference list.',
  rc_str:'Structure', rc_str_ok:'Found introduction, conclusion and reference list.', rc_str_miss:'Not found: {l}. Check that the headings are clearly named.', rc_str_h:'Detected headings',
  rc_intro:'Introduction', rc_concl:'Conclusion', rc_refs:'Reference list',
  rc_q:'Research question', rc_q_none:'You haven’t entered a research question in PaperScout yet, so it can’t be checked whether the introduction and conclusion pick it up.', rc_q_ok:'The key terms of your research question appear in the introduction and the conclusion.', rc_q_part:'These key terms of your question are missing in the {s}: {l}. Address the question there explicitly.', rc_q_nosec:'Introduction or conclusion were not detected, so it couldn’t be checked whether the question appears there.',
  rc_cit:'Citations and references', rc_cit_ok:'{c} citations in the text, {r} entries in the list. Every checked citation has a matching entry.', rc_cit_miss:'{m} of {c} citations have no matching entry in the reference list.', rc_cit_unused:'{u} entries in the list don’t seem to be cited in the text.', rc_cit_unused1:'1 entry in the list doesn’t seem to be cited in the text.', rc_cit_none:'No citations in the format (Author, Year) or [1] were found in the text.', rc_cit_norefs:'No reference list found, so citations can’t be matched.', rc_cit_num:'{c} numbered citations, {r} entries in the list.', rc_cit_num_bad:'The text cites up to number {m}, but the list only has {r} entries.',
  rc_miss_l:'Without entry', rc_unused_l:'Not cited',
  rc_sent:'Sentence length', rc_sent_ok:'On average {a} words per sentence. Easy to read.', rc_sent_long:'{n} sentences have more than 35 words (average {a}). Split them up to make the text easier to read.', rc_sent_l:'The longest sentences',
  rc_fill:'Filler words and colloquial language', rc_fill_ok:'Hardly any filler words found.', rc_fill_w:'{n} filler words found. Delete them or use more precise words.',
  rc_ich:'First person', rc_ich_ok:'No first person found.', rc_ich_few:'First person found only {n} times. Check whether it is intended there.', rc_ich_w:'First person found {n} times. Check whether your faculty allows it.',
  rv_ai_h:'Content feedback by AI', rv_soon:'Coming soon', rv_ai_p:'In future, an AI will review the content of your thesis here and suggest concrete improvements.',
  ai_1:'Common thread between chapters', ai_2:'Is the research question answered in the conclusion?', ai_3:'Argument and evidence', ai_4:'Academic writing style',
  rv_last:'Last check: {f} on {d}'
});
Object.assign(STR.es, {
  rv_h:'Revisión con IA de tu trabajo', rv_beta:'Beta', rv_p:'Sube tu trabajo. Solo se lee en tu navegador y nunca sale de tu dispositivo.',
  rv_drop:'Arrastra un archivo aquí o elige uno', rv_types:'PDF, Word (.docx) o texto (.txt)', rv_pick:'Elegir archivo',
  rv_busy:'Revisando tu trabajo …', rv_s1:'Leyendo el texto', rv_s2:'Detectando la estructura', rv_s3:'Comparando citas y bibliografía', rv_s4:'Revisando el estilo',
  rv_err:'No se pudo leer el archivo. Prueba con otro o guárdalo como .docx.', rv_err_type:'Este formato no es compatible. Usa PDF, .docx o .txt.', rv_err_empty:'Apenas se encontró texto en el archivo. Los PDF escaneados no funcionan.',
  rv_rep:'Informe de revisión', rv_file:'{f} · {n} palabras · revisado el {d}', rv_sum:'{ok} correctos · {w} avisos', rv_again:'Revisar una nueva versión',
  rv_rules:'Esta versión revisa con reglas fijas: extensión, estructura, citas y estilo. La valoración del contenido con IA está en preparación.',
  rc_len:'Extensión', rc_len_ok:'{n} palabras en el texto. Encaja con tu objetivo de unas {g} palabras.', rc_len_lo:'{n} palabras en el texto. Tu objetivo son unas {g}. Faltan unas {d}.', rc_len_hi:'{n} palabras en el texto. Son unas {d} más que tu objetivo de {g}. Comprueba si tu normativa fija un máximo.',
  rc_len_note:'Contadas sin la bibliografía.',
  rc_str:'Estructura', rc_str_ok:'Introducción, conclusión y bibliografía encontradas.', rc_str_miss:'No encontrado: {l}. Comprueba que los títulos estén bien nombrados.', rc_str_h:'Títulos detectados',
  rc_intro:'Introducción', rc_concl:'Conclusión', rc_refs:'Bibliografía',
  rc_q:'Pregunta de investigación', rc_q_none:'Aún no has escrito tu pregunta en PaperScout, así que no se puede comprobar si la introducción y la conclusión la retoman.', rc_q_ok:'Los términos clave de tu pregunta aparecen en la introducción y en la conclusión.', rc_q_part:'Faltan estos términos clave de tu pregunta en la {s}: {l}. Retoma la pregunta ahí de forma explícita.', rc_q_nosec:'No se detectó la introducción o la conclusión, así que no se pudo comprobar si la pregunta aparece.',
  rc_cit:'Citas y bibliografía', rc_cit_ok:'{c} citas en el texto, {r} entradas en la lista. Cada cita revisada tiene su entrada.', rc_cit_miss:'{m} de {c} citas no tienen entrada en la bibliografía.', rc_cit_unused:'{u} entradas de la lista no parecen citarse en el texto.', rc_cit_unused1:'1 entrada de la lista no parece citarse en el texto.', rc_cit_none:'No se encontraron citas con el formato (Autor, Año) o [1].', rc_cit_norefs:'No se encontró bibliografía, así que no se pueden comparar las citas.', rc_cit_num:'{c} citas numeradas, {r} entradas en la lista.', rc_cit_num_bad:'El texto cita hasta el número {m}, pero la lista solo tiene {r} entradas.',
  rc_miss_l:'Sin entrada', rc_unused_l:'No citadas',
  rc_sent:'Longitud de las frases', rc_sent_ok:'De media {a} palabras por frase. Se lee bien.', rc_sent_long:'{n} frases tienen más de 35 palabras (media {a}). Divídelas para que el texto se lea mejor.', rc_sent_l:'Las frases más largas',
  rc_fill:'Muletillas y lenguaje coloquial', rc_fill_ok:'Apenas hay muletillas.', rc_fill_w:'{n} muletillas encontradas. Bórralas o usa palabras más precisas.',
  rc_ich:'Primera persona', rc_ich_ok:'No se encontró primera persona.', rc_ich_few:'Primera persona solo {n} veces. Comprueba si es intencionado ahí.', rc_ich_w:'Primera persona encontrada {n} veces. Comprueba si tu facultad lo permite.',
  rv_ai_h:'Comentarios de contenido con IA', rv_soon:'Próximamente', rv_ai_p:'Aquí una IA valorará en el futuro el contenido de tu trabajo y propondrá mejoras concretas.',
  ai_1:'Hilo conductor entre capítulos', ai_2:'¿Se responde la pregunta en la conclusión?', ai_3:'Argumentación y pruebas', ai_4:'Estilo de escritura académico',
  rv_last:'Última revisión: {f} el {d}'
});
{ const tk = TASKS.find(x=>x.id==='review'); if(tk) tk.tool = 'revCheck'; }

let rvState = 'idle', rvRep = null, rvStep = 0, rvErr = '';
const ICO_SPARK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
const ICO_FILE = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M12 18v-6"/><path d="M9 15l3-3 3 3"/></svg>';

TOOLS.revCheck = ()=>{
  const head = `<div class="rvhead"><span class="rvspark">${ICO_SPARK}</span><h2 style="margin:0">${t('rv_h')}</h2><span class="rvbeta">${t('rv_beta')}</span></div>`;
  if(rvState==='busy') return head + `<div class="card rvbusy"><div class="rvspin" aria-hidden="true"></div><p style="margin:0 0 10px;font-weight:600">${t('rv_busy')}</p>
    <ul class="rvsteps">${['rv_s1','rv_s2','rv_s3','rv_s4'].map((k,i)=>`<li class="${i<rvStep?'done':i===rvStep?'now':''}"><i>${i<rvStep?'✓':''}</i><span>${t(k)}</span></li>`).join('')}</ul></div>`;
  if(rvState==='done' && rvRep) return head + rvReport(rvRep) + rvAiCard();
  const last = thesis.rev ? `<p class="hint" style="margin:8px 0 0">${t('rv_last',{f:esc(thesis.rev.f), d:new Date(thesis.rev.d).toLocaleDateString(L)})}</p>` : '';
  return head + `<p class="hint" style="margin:-2px 0 10px">${t('rv_p')}</p>
    <label class="rvdrop" id="rvDrop" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="event.preventDefault();this.classList.remove('over');rvFile(event.dataTransfer.files[0])">
      <span class="rvic">${ICO_FILE}</span><b>${t('rv_drop')}</b><span class="hint" style="margin:2px 0 10px">${t('rv_types')}</span>
      <span class="sbtn pri">${t('rv_pick')}</span>
      <input type="file" accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" onchange="rvFile(this.files[0])" hidden></label>
    ${rvErr ? `<p class="hint" style="color:var(--bad);margin:8px 0 0">${rvErr}</p>` : ''}${last}` + rvAiCard();
};
function rvAiCard(){
  return `<div class="card rvai"><div class="rvaih"><span class="rvspark">${ICO_SPARK}</span><b>${t('rv_ai_h')}</b><span class="rvsoon">${t('rv_soon')}</span></div>
    <p class="hint" style="margin:6px 0 10px">${t('rv_ai_p')}</p>
    ${['ai_1','ai_2','ai_3','ai_4'].map(k=>`<div class="rvairow"><span>${t(k)}</span><i></i></div>`).join('')}</div>`;
}
function rvReport(r){
  const ok = r.checks.filter(c=>c.s==='ok').length, w = r.checks.length - ok;
  return `<div class="card rvrep">
    <div class="rvrh"><div><p style="margin:0;font-weight:700;font-size:16px">${t('rv_rep')}</p><p class="hint" style="margin:2px 0 0">${t('rv_file',{f:esc(r.f), n:fmtN(r.words), d:new Date(r.d).toLocaleDateString(L)})}</p></div>
      <span class="rvsum">${t('rv_sum',{ok, w})}</span></div>
    ${r.checks.map(c=>`<details class="rvc ${c.s}" ${c.s!=='ok'?'open':''}><summary><span class="ci ${c.s==='ok'?'ok':c.s==='info'?'inf':'no'}">${c.s==='ok'?'✓':c.s==='info'?'i':'!'}</span><span class="rvct">${esc(t(c.t))}</span><span class="car">▾</span></summary>
      <div class="rvcb">${c.msg.map(m=>`<p class="${m.c||''}">${rvRt(m)}</p>`).join('')}${c.list && c.list.items.length ? `<p class="rvll">${esc(t(c.list.l))}</p><ul>${c.list.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div></details>`).join('')}
    <p class="hint" style="margin:10px 0 0">${t('rv_rules')}</p>
    <div class="btnrow" style="margin:12px 0 0"><button class="sbtn pri" onclick="rvState='idle';rvRep=null;renderTask()">${t('rv_again')}</button></div></div>`;
}

/* --- Datei lesen: TXT direkt, DOCX selbst entpacken, PDF mit pdf.js (nur bei Bedarf geladen) --- */
async function rvFile(file){
  if(!file) return;
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if(!['pdf','docx','txt'].includes(ext)){ rvErr = t('rv_err_type'); renderTask(); return; }
  rvErr = ''; rvState = 'busy'; rvStep = 0; renderTask();
  const step = n=>new Promise(r=>setTimeout(()=>{ rvStep = n; if(curTask==='review') renderTask(); r(); }, 450));
  try{
    const paras = ext==='txt' ? rvParasFromText(await file.text()) : ext==='docx' ? await rvDocx(await file.arrayBuffer()) : await rvPdf(await file.arrayBuffer());
    if(paras.map(p=>p.t).join(' ').split(/\s+/).length < 80) throw new Error('empty');
    await step(1); const doc = rvStructure(paras);
    await step(2); await step(3);
    rvRep = rvAnalyse(doc, file.name); await step(4);
    thesis.rev = {f:file.name, d:rvRep.d, words:rvRep.words}; saveThesis();
    rvState = 'done';
  }catch(e){ rvState = 'idle'; rvErr = t(e && e.message==='empty' ? 'rv_err_empty' : 'rv_err'); }
  if(curTask==='review') renderTask();
}
function rvParasFromText(s){ return rvLines(s.replace(/\r/g,'').split('\n')); }
async function rvUnzip(buf, name){
  const dv = new DataView(buf); let e = buf.byteLength - 22;
  while(e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if(e < 0) throw new Error('zip');
  const n = dv.getUint16(e+10, true); let p = dv.getUint32(e+16, true);
  for(let i=0;i<n;i++){
    const comp = dv.getUint16(p+10, true), size = dv.getUint32(p+20, true), fl = dv.getUint16(p+28, true), xl = dv.getUint16(p+30, true), cl = dv.getUint16(p+32, true), off = dv.getUint32(p+42, true);
    const fname = new TextDecoder().decode(new Uint8Array(buf, p+46, fl));
    if(fname === name){
      const data = new Uint8Array(buf, off + 30 + dv.getUint16(off+26, true) + dv.getUint16(off+28, true), size);
      if(comp === 0) return new TextDecoder().decode(data);
      const out = await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
      return new TextDecoder().decode(out);
    }
    p += 46 + fl + xl + cl;
  }
  throw new Error('nodoc');
}
async function rvDocx(buf){
  const xml = new DOMParser().parseFromString(await rvUnzip(buf, 'word/document.xml'), 'application/xml');
  return [...xml.getElementsByTagName('w:p')].map(p=>{
    let txt = ''; p.querySelectorAll('*').forEach(n=>{ if(n.nodeName==='w:t') txt += n.textContent; else if(n.nodeName==='w:tab' || n.nodeName==='w:br') txt += ' '; });
    const st = p.getElementsByTagName('w:pStyle')[0]?.getAttribute('w:val') || '';
    const m = st.match(/(?:heading|berschrift|titre|t[ií]tulo|kop)\s*(\d)/i);
    return {t:txt.replace(/\s+/g,' ').trim(), h:m ? +m[1] : 0};
  }).filter(p=>p.t);
}
function rvLoadPdfJs(){
  if(window.pdfjsLib) return Promise.resolve();
  return new Promise((res, rej)=>{ const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'; s.onload = ()=>{ pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; res(); }; s.onerror = rej; document.head.appendChild(s); });
}
async function rvPdf(buf){
  await rvLoadPdfJs();
  const pdf = await pdfjsLib.getDocument({data:new Uint8Array(buf)}).promise; let lines = [], cur = '';
  for(let i=1;i<=pdf.numPages;i++){
    const tc = await (await pdf.getPage(i)).getTextContent();
    tc.items.forEach(it=>{ cur += it.str; if(it.hasEOL){ lines.push(cur); cur = ''; } });
    if(cur){ lines.push(cur); cur = ''; } lines.push('');
  }
  return rvLines(lines);
}
// Zeilen zu Absätzen: Leerzeile, Überschrift oder kurze Zeile mit Satzende trennen
function rvLines(lines){
  const out = []; let buf2 = '';
  const flush = ()=>{ const s = buf2.replace(/\s+/g,' ').trim(); if(s) out.push({t:s, h:0}); buf2 = ''; };
  lines.forEach(l=>{ const s = l.trim();
    if(!s){ flush(); return; }
    if(/^\d{1,3}$/.test(s)) return; // Seitenzahl
    if(rvHeadLike(s)){ flush(); out.push({t:s, h:0}); return; }
    buf2 = buf2 ? (buf2.endsWith('-') ? buf2.slice(0,-1) + s : buf2 + ' ' + s) : s;
    if(/[.!?:]$/.test(s) && s.length < 60) flush();
  });
  flush(); return out;
}

/* --- Aufbau erkennen --- */
const RV_SEC = {
  intro:/^(\d+(\.\d+)*\.?\s+)?(einleitung|einführung|introduction|introducción)\b/i,
  concl:/^(\d+(\.\d+)*\.?\s+)?(fazit|schluss|schlussbetrachtung|zusammenfassung( und ausblick)?|diskussion und fazit|conclusions?|summary and outlook|conclusi[oó]n(es)?)\b/i,
  refs:/^(literaturverzeichnis|literatur|quellenverzeichnis|quellen|references|reference list|bibliography|bibliograf[ií]a|referencias)\s*$/i,
  stop:/^(anhang|appendix|anexos?|eidesstattliche|ehrenwörtliche|declaration|selbstständigkeitserklärung)/i
};
function rvHeadLike(s){ return s.length <= 90 && !/[.!?;:,]$/.test(s) && (/^\d+(\.\d+)*\.?\s+\p{Lu}/u.test(s) || RV_SEC.intro.test(s) || RV_SEC.concl.test(s) || RV_SEC.refs.test(s) || RV_SEC.stop.test(s)); }
function rvStructure(paras){
  paras.forEach(p=>{ if(!p.h && rvHeadLike(p.t) && p.t.split(' ').length <= 12) p.h = (p.t.match(/^\d+((\.\d+)*)/)?.[1].split('.').length) || 1; });
  const hs = paras.map((p,i)=>({i, p})).filter(o=>o.p.h);
  const find = re=>hs.find(o=>re.test(o.p.t));
  const sec = (o)=>{ if(!o) return null; const nx = hs.find(x=>x.i > o.i && x.p.h <= o.p.h); return paras.slice(o.i+1, nx ? nx.i : paras.length).map(p=>p.t).join('\n'); };
  const refH = find(RV_SEC.refs);
  let refs = [];
  if(refH){ const nx = hs.find(x=>x.i > refH.i && (RV_SEC.stop.test(x.p.t))); refs = paras.slice(refH.i+1, nx ? nx.i : paras.length).filter(p=>!p.h && p.t.length > 25).map(p=>p.t); }
  const bodyEnd = refH ? refH.i : paras.length;
  const body = paras.slice(0, bodyEnd).filter(p=>!p.h).map(p=>p.t).join('\n');
  return {paras, heads:hs.map(o=>o.p.t), intro:sec(find(RV_SEC.intro)), concl:sec(find(RV_SEC.concl)), hasRefs:!!refH, refs, body};
}

/* --- Prüfungen --- */
const RV_STOP = new Set('der die das und oder aber in im auf an zu mit von für bei aus nach über unter wie was welche welcher welches inwiefern inwieweit warum ein eine einer eines einem einen sich ist sind wird werden hat haben the and or of in on at to with for from by how what which why does do is are a an el la los las de del y o en con por para cómo qué cuál cuáles es son un una'.split(' '));
function rvWords(s){ return (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []); }
function rvLang(s){ const w = rvWords(s.slice(0, 20000).toLowerCase()), c = k=>w.filter(x=>k.includes(x)).length;
  const de = c(['der','die','und','nicht','ist','mit']), en = c(['the','and','of','is','with','that']), es = c(['el','los','que','y','con','una']);
  return de >= en && de >= es ? 'de' : en >= es ? 'en' : 'es'; }
// Meldungen werden als Schlüssel gespeichert und erst beim Anzeigen übersetzt (Sprachwechsel)
const RVT = (k, v, c)=>({k, v:v||{}, c});
function rvRt(x){ if(x==null) return ''; if(typeof x==='number') return fmtN(x); if(Array.isArray(x)) return x.map(rvRt).join(', '); if(typeof x==='object') { const v = {}; for(const k in x.v) v[k] = rvRt(x.v[k]); return t(x.k, v); } return String(x); }
function rvAnalyse(doc, fname){
  const checks = [], body = doc.body, lang = rvLang(body), words = rvWords(body).length, goal = totalWords();
  // 1 Umfang
  const diff = words - goal, tol = goal * .1;
  checks.push({t:'rc_len', s:Math.abs(diff) <= tol ? 'ok' : 'warn', msg:[RVT(Math.abs(diff) <= tol ? 'rc_len_ok' : diff < 0 ? 'rc_len_lo' : 'rc_len_hi', {n:words, g:goal, d:Math.round(Math.abs(diff)/50)*50}), RVT('rc_len_note',{},'muted')]});
  // 2 Aufbau
  const miss = [!doc.intro && RVT('rc_intro'), !doc.concl && RVT('rc_concl'), !doc.hasRefs && RVT('rc_refs')].filter(Boolean);
  checks.push({t:'rc_str', s:miss.length ? 'warn' : 'ok', msg:[miss.length ? RVT('rc_str_miss',{l:miss}) : RVT('rc_str_ok')], list:{l:'rc_str_h', items:doc.heads.slice(0, 20)}});
  // 3 Forschungsfrage in Einleitung und Fazit
  if(!thesis.question) checks.push({t:'rc_q', s:'info', msg:[RVT('rc_q_none')]});
  else if(!doc.intro || !doc.concl) checks.push({t:'rc_q', s:'info', msg:[RVT('rc_q_nosec')]});
  else {
    const keys = [...new Set(rvWords(thesis.question.toLowerCase()).filter(w=>w.length > 4 && !RV_STOP.has(w)))].slice(0, 8);
    const has = (txt, k)=>txt.toLowerCase().includes(k.slice(0, Math.max(5, k.length - 2)));
    const mi = keys.filter(k=>!has(doc.intro, k)), mc = keys.filter(k=>!has(doc.concl, k)), msg = [];
    if(mi.length > keys.length/3) msg.push(RVT('rc_q_part',{s:RVT('rc_intro'), l:esc(mi.join(', '))}));
    if(mc.length > keys.length/3) msg.push(RVT('rc_q_part',{s:RVT('rc_concl'), l:esc(mc.join(', '))}));
    checks.push({t:'rc_q', s:msg.length ? 'warn' : 'ok', msg:msg.length ? msg : [RVT('rc_q_ok')]});
  }
  // 4 Zitate gegen Literaturverzeichnis
  const num = [...body.matchAll(/\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g)].flatMap(m=>m[1].split(/[,–-]/).map(x=>+x.trim()));
  const ay = [];
  for(const m of body.matchAll(/\(([^()]{2,200}?\b(?:1[89]\d{2}|20\d{2})[a-z]?[^()]{0,80})\)/g))
    m[1].split(';').forEach(part=>{ const mm = part.match(/(?:vgl\.\s*|see\s*|cf\.\s*)?(\p{Lu}[\p{L}'’-]+(?:\s+(?:von|van|de|del|der)\s+\p{Lu}[\p{L}'’-]+)?)(?:\s+(?:et al\.|u\. ?a\.|y col\.)|\s*(?:&|und|and|y)\s*\p{Lu}[\p{L}'’-]+)?,?\s*\(?((?:1[89]|20)\d{2})/u); if(mm) ay.push({a:mm[1], y:mm[2]}); });
  for(const m of body.matchAll(/(\p{Lu}[\p{L}'’-]{2,})(?:\s+(?:et al\.|u\. ?a\.)|\s+(?:und|and|&|y)\s+\p{Lu}[\p{L}'’-]+)?\s+\(((?:1[89]|20)\d{2})[a-z]?[,)]/gu)) ay.push({a:m[1], y:m[2]});
  const uniq = [...new Map(ay.map(c=>[c.a.toLowerCase()+c.y, c])).values()];
  if(!uniq.length && !num.length) checks.push({t:'rc_cit', s:'warn', msg:[RVT('rc_cit_none')]});
  else if(!doc.hasRefs || !doc.refs.length) checks.push({t:'rc_cit', s:'warn', msg:[RVT('rc_cit_norefs')]});
  else if(num.length > uniq.length){
    const mx = Math.max(...num);
    checks.push({t:'rc_cit', s:mx > doc.refs.length ? 'warn' : 'ok', msg:[RVT('rc_cit_num',{c:num.length, r:doc.refs.length}), ...(mx > doc.refs.length ? [RVT('rc_cit_num_bad',{m:mx, r:doc.refs.length})] : [])]});
  } else {
    const R = doc.refs.map(r=>r.toLowerCase());
    const missing = uniq.filter(c=>!R.some(r=>r.includes(c.a.toLowerCase()) && r.includes(c.y)));
    const unused = doc.refs.filter(r=>{ const a = (r.match(/^\p{Lu}[\p{L}'’-]+/u)||[''])[0].toLowerCase(), y = (r.match(/(?:1[89]|20)\d{2}/)||[''])[0];
      return a && y && !uniq.some(c=>c.a.toLowerCase()===a && c.y===y); });
    const msg = []; if(missing.length) msg.push(RVT('rc_cit_miss',{m:missing.length, c:uniq.length})); if(unused.length) msg.push(RVT(unused.length===1 ? 'rc_cit_unused1' : 'rc_cit_unused',{u:unused.length}));
    checks.push({t:'rc_cit', s:msg.length ? 'warn' : 'ok', msg:msg.length ? msg : [RVT('rc_cit_ok',{c:uniq.length, r:doc.refs.length})],
      list:missing.length ? {l:'rc_miss_l', items:missing.slice(0, 12).map(c=>c.a+' ('+c.y+')')} : unused.length ? {l:'rc_unused_l', items:unused.slice(0, 8).map(r=>r.length > 110 ? r.slice(0, 110)+' …' : r)} : null});
  }
  // 5 Satzlänge
  const sents = body.replace(/\b(z|u|d|e|bzw|vgl|ca|bspw|ggf|usw|etc|et al|Abb|Tab|Nr|S|p|pp|e\.g|i\.e)\./gi, m=>m.replace(/\./g,'·')).split(/(?<=[.!?])\s+(?=[\p{Lu}„"(])/u).map(s=>s.trim()).filter(s=>rvWords(s).length >= 3);
  const lens = sents.map(s=>rvWords(s).length), avg = lens.length ? Math.round(lens.reduce((a,b)=>a+b, 0) / lens.length) : 0;
  const longS = sents.filter(s=>rvWords(s).length > 35);
  checks.push({t:'rc_sent', s:longS.length > Math.max(3, sents.length * .05) ? 'warn' : 'ok', msg:[longS.length > Math.max(3, sents.length * .05) ? RVT('rc_sent_long',{n:longS.length, a:avg}) : RVT('rc_sent_ok',{a:avg})],
    list:longS.length ? {l:'rc_sent_l', items:longS.sort((a,b)=>b.length-a.length).slice(0, 3).map(s=>{ s = s.replace(/·/g,'.'); return s.length > 220 ? s.slice(0, 220)+' …' : s; })} : null});
  // 6 Füllwörter
  const FILL = {de:['eigentlich','halt','quasi','irgendwie','total','ziemlich','natürlich','wirklich','sozusagen','gewissermaßen','echt','super','mega','einfach mal','im Grunde'],
    en:['really','basically','actually','kind of','sort of','a lot of','pretty much','obviously','literally','stuff','totally','very much'],
    es:['realmente','básicamente','obviamente','un montón','súper','totalmente','o sea','pues','la verdad']}[lang];
  const low = ' ' + body.toLowerCase().replace(/[^\p{L}\s]/gu, ' ').replace(/\s+/g, ' ') + ' ';
  const fc = FILL.map(w=>({w, n:low.split(' '+w.toLowerCase()+' ').length - 1})).filter(o=>o.n).sort((a,b)=>b.n-a.n), fn = fc.reduce((a,o)=>a+o.n, 0);
  checks.push({t:'rc_fill', s:fn > Math.max(5, words/2000) ? 'warn' : 'ok', msg:[fn > Math.max(5, words/2000) ? RVT('rc_fill_w',{n:fn}) : RVT('rc_fill_ok')], list:fc.length ? {l:'rc_fill', items:fc.slice(0, 8).map(o=>o.w+' · '+o.n+'×')} : null});
  // 7 Ich-Form
  const ichRe = {de:/\b(ich|mein|meine|meinen|meiner|meines|mir|mich)\b/gi, en:/\b(I|my|me|mine)\b/g, es:/\b(yo|mi|mis)\b/gi}[lang];
  const ich = (body.match(ichRe) || []).length;
  checks.push({t:'rc_ich', s:ich > 3 ? 'info' : 'ok', msg:[ich > 3 ? RVT('rc_ich_w',{n:ich}) : ich ? RVT('rc_ich_few',{n:ich}) : RVT('rc_ich_ok')]});
  return {f:fname, d:Date.now(), words, checks};
}

/* ---------- Start ---------- */
loadThesis();
applyStatic();
if(DEMO && !thesis) demoSeed();
else show(thesis ? 'home' : 'setup', false);
