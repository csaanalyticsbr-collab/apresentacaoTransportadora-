/* ===== FreteReal Presentation — script.js ===== */

(function () {
    'use strict';

    // ── Elements ──
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    const dotsEl = document.getElementById('dots');
    const notesPanel = document.getElementById('notesPanel');
    const notesContent = document.getElementById('notesContent');
    const notesBtn = document.getElementById('notesBtn');
    const closeNotes = document.getElementById('closeNotes');

    let current = 0;
    const total = slides.length;

    // ── Presenter Scripts ──
    const scripts = {
        1: '<h3>Abertura</h3><p>Obrigado pela presença de vocês. Estamos aqui para apresentar o <b>FreteReal</b>.</p><blockquote>"O maior desafio das transportadoras hoje não é fechar fretes — é entender a lucratividade líquida real de cada viagem."</blockquote><p>Desenvolvemos o FreteReal exatamente para resolver essa lacuna.</p>',
        2: '<h3>O Vazamento Silencioso</h3><p>As transportadoras calculam margem de forma retroativa ou aproximada.</p><blockquote>"Sem o FreteReal, a empresa vive cega — horas gastas em planilhas que já nascem desatualizadas."</blockquote><p>Com o FreteReal, a rentabilidade de cada viagem é calculada automaticamente no ato da importação dos dados.</p>',
        3: '<h3>Dashboard Operacional</h3><p>Esse painel mostra a saúde financeira da frota todas as manhãs.</p><blockquote>"O foco é ação cirúrgica. Semáforo de clientes e rotas críticas para renegociação imediata."</blockquote><p>Clique nos indicadores para filtrar os dados e demonstrar a interatividade para o cliente.</p>',
        4: '<h3>Inteligência Preditiva</h3><p>No plano Business, a plataforma projeta o futuro com modelos do Google Gemini.</p><blockquote>"Podemos simular oscilações no preço do diesel e ver o impacto na margem antes do mês começar."</blockquote><p>Arraste os sliders ao vivo durante a apresentação para impressionar o cliente com a resposta instantânea.</p>',
        5: '<h3>Custos e Alertas</h3><p>O coração do sistema está na simplicidade de parametrização.</p><blockquote>"Definida a margem alvo de 25%, o FreteReal roda como um sentinela silencioso."</blockquote><p>Clique no botão "Simular Alerta" para demonstrar o fluxo de notificação no celular.</p>',
        6: '<h3>Arquitetura e Segurança</h3><p>Lidamos com dados financeiros estratégicos, por isso construímos o FreteReal sobre pilares de segurança robustos.</p><blockquote>"Next.js para velocidade e Supabase com Row Level Security para isolamento absoluto dos dados."</blockquote><p>Conformidade total com a LGPD.</p>',
        7: '<h3>Planos e Valores</h3><p>Modelo escalável projetado para crescer com a frota.</p><blockquote>"O plano Pro é nosso campeão de vendas — automação de alertas e sugestões de IA por excelente custo-benefício."</blockquote><p>Alterne entre Mensal e Anual para mostrar a economia de 20%.</p>',
        8: '<h3>Fechamento</h3><p>Objetivo: devolver o controle das margens para os diretores.</p><blockquote>"Sugerimos um diagnóstico gratuito de 10 viagens antigas. Podemos assinar NDA e mostrar o dinheiro que escapa."</blockquote><p>Pergunte: "O que acham de agendarmos para essa semana?"</p>'
    };

    // ── Navigation ──
    function go(idx) {
        if (idx < 0 || idx >= total) return;
        slides.forEach((s, i) => {
            s.classList.toggle('active', i === idx);
        });
        current = idx;
        prevBtn.disabled = current === 0;
        nextBtn.disabled = current === total - 1;
        progressBar.style.width = ((current + 1) / total * 100) + '%';
        document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('on', i === idx));
        notesContent.innerHTML = scripts[current + 1] || '';
        onSlideEnter(current + 1);
    }

    function createDots() {
        dotsEl.innerHTML = '';
        for (let i = 0; i < total; i++) {
            const d = document.createElement('div');
            d.className = 'dot' + (i === 0 ? ' on' : '');
            d.addEventListener('click', () => go(i));
            dotsEl.appendChild(d);
        }
    }

    prevBtn.addEventListener('click', () => go(current - 1));
    nextBtn.addEventListener('click', () => go(current + 1));
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') go(current + 1);
        if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(current - 1);
    });

    // ── Notes Panel ──
    notesBtn.addEventListener('click', () => notesPanel.classList.toggle('open'));
    closeNotes.addEventListener('click', () => notesPanel.classList.remove('open'));

    // ── Per-Slide Events ──
    function onSlideEnter(num) {
        if (num === 3) animateBars();
        if (num === 5) resetWA();
    }

    // ── SLIDE 3: Dashboard Interactivity ──
    const kpis = document.querySelectorAll('.kpi');
    const tableRows = document.querySelectorAll('.dtable tbody tr');
    const chartBars = document.querySelectorAll('.hbar');

    kpis.forEach(k => {
        k.addEventListener('click', () => {
            kpis.forEach(x => x.classList.remove('active'));
            k.classList.add('active');
            filterDash(k.dataset.f);
        });
    });

    function filterDash(f) {
        tableRows.forEach(r => {
            if (f === 'all') { r.classList.remove('dim'); return; }
            r.classList.toggle('dim', r.dataset.s !== f);
        });
        chartBars.forEach(b => {
            if (f === 'all') { b.classList.remove('dim'); return; }
            b.classList.toggle('dim', b.dataset.s !== f);
        });
    }

    function animateBars() {
        document.querySelectorAll('.hbar-fill').forEach(fill => {
            const w = fill.dataset.w;
            fill.style.width = '0';
            requestAnimationFrame(() => {
                requestAnimationFrame(() => { fill.style.width = w + '%'; });
            });
        });
    }

    // ── SLIDE 4: Simulator ──
    const tripSlider = document.getElementById('tripSlider');
    const dieselSlider = document.getElementById('dieselSlider');
    const tripCountEl = document.getElementById('tripCount');
    const dieselPriceEl = document.getElementById('dieselPrice');
    const projRevenueEl = document.getElementById('projRevenue');
    const projMarginEl = document.getElementById('projMargin');
    const projProfitEl = document.getElementById('projProfit');
    const simMsgEl = document.getElementById('simMsg');
    const trendLine = document.getElementById('trendLine');
    const trendArea = document.getElementById('trendArea');
    const chartGradStop = document.querySelector('#cg stop:first-child');

    function updateSim() {
        const trips = +tripSlider.value;
        const diesel = +dieselSlider.value;

        tripCountEl.textContent = trips;
        dieselPriceEl.textContent = 'R$ ' + diesel.toFixed(2).replace('.', ',');

        const avgTicket = 1542.85;
        const revenue = trips * avgTicket;
        let margin = 29.6 - (diesel - 5.9) * 5.2 + (trips - 315) * 0.008;
        margin = Math.max(2, Math.min(45, margin));
        const profit = revenue * margin / 100;

        projRevenueEl.textContent = 'R$ ' + Math.round(revenue).toLocaleString('pt-BR');
        projMarginEl.textContent = margin.toFixed(1) + '%';
        projProfitEl.textContent = 'R$ ' + Math.round(profit).toLocaleString('pt-BR');

        // SVG curve
        const yStart = 68;
        const yMid = Math.max(10, 75 - margin * 1.6);
        const yEnd = Math.max(5, 70 - margin * 1.8);
        const linePath = `M0 ${yStart} Q100 ${yMid} 200 ${yMid} T300 ${yEnd}`;
        trendLine.setAttribute('d', linePath);
        trendArea.setAttribute('d', linePath + ' L300 80 L0 80Z');

        // Colors
        let color, cls, msg;
        if (margin < 20) {
            color = 'var(--red)'; cls = 'red';
            msg = `⚠️ <b>Alerta da IA:</b> Margem projetada de <b>${margin.toFixed(1)}%</b> — abaixo da meta. Renegociar contratos com urgência.`;
        } else if (margin >= 25) {
            color = 'var(--green)'; cls = 'green';
            msg = `🏆 <b>Eficiência Operacional:</b> Margem em <b>${margin.toFixed(1)}%</b>, acima da meta de 25%. Cenário favorável para expansão.`;
        } else {
            color = 'var(--yellow)'; cls = 'yellow';
            msg = `💡 <b>Atenção:</b> Margem de <b>${margin.toFixed(1)}%</b> estável. Monitorar custos de retornos vazios.`;
        }

        trendLine.style.stroke = color;
        chartGradStop.setAttribute('stop-color', color);
        projMarginEl.className = cls;
        projProfitEl.className = cls;

        simMsgEl.innerHTML = msg;
        simMsgEl.style.borderColor = color.replace('var(--', 'rgba(').replace(')', '') === color ? '' : '';
        // Simplified: just use inline classes
        simMsgEl.className = 'sim-msg';
        if (cls === 'red') { simMsgEl.style.background = 'rgba(244,63,94,.04)'; simMsgEl.style.borderColor = 'rgba(244,63,94,.15)'; }
        else if (cls === 'green') { simMsgEl.style.background = 'rgba(16,185,129,.04)'; simMsgEl.style.borderColor = 'rgba(16,185,129,.15)'; }
        else { simMsgEl.style.background = 'rgba(234,179,8,.04)'; simMsgEl.style.borderColor = 'rgba(234,179,8,.15)'; }
    }

    tripSlider.addEventListener('input', updateSim);
    dieselSlider.addEventListener('input', updateSim);

    // ── SLIDE 5: WhatsApp Simulation ──
    const btnSim = document.getElementById('btnSimAlert');
    const waB1 = document.getElementById('waB1');
    const waB2 = document.getElementById('waB2');
    const waTyping = document.getElementById('waTyping');
    const waBody = document.getElementById('waBody');

    function resetWA() {
        waB1.style.display = 'none';
        waB2.style.display = 'none';
        waTyping.style.display = 'none';
    }

    btnSim.addEventListener('click', () => {
        resetWA();
        btnSim.disabled = true;
        btnSim.textContent = 'Simulando...';
        scrollWA();

        // Step 1: Show typing
        waTyping.style.display = 'flex';
        scrollWA();

        // Step 2: First message
        setTimeout(() => {
            waTyping.style.display = 'none';
            waB1.style.display = 'block';
            scrollWA();

            // Step 3: Typing again
            setTimeout(() => {
                waTyping.style.display = 'flex';
                scrollWA();

                // Step 4: Second message
                setTimeout(() => {
                    waTyping.style.display = 'none';
                    waB2.style.display = 'block';
                    scrollWA();
                    btnSim.disabled = false;
                    btnSim.textContent = '⚡ Simular Alerta no Celular';
                }, 1600);
            }, 800);
        }, 1400);
    });

    function scrollWA() {
        requestAnimationFrame(() => { waBody.scrollTop = waBody.scrollHeight; });
    }

    // ── SLIDE 7: Billing Toggle ──
    const billToggle = document.getElementById('billToggle');
    const priceEls = document.querySelectorAll('.pv');
    const mLbl = document.getElementById('mLbl');
    const yLbl = document.getElementById('yLbl');

    billToggle.addEventListener('change', () => {
        const yearly = billToggle.checked;
        mLbl.classList.toggle('active', !yearly);
        yLbl.classList.toggle('active', yearly);
        priceEls.forEach(el => {
            el.style.opacity = '0';
            setTimeout(() => {
                el.textContent = yearly ? el.dataset.y : el.dataset.m;
                el.style.opacity = '1';
            }, 120);
        });
    });

    // ── Modal ──
    const modal = document.getElementById('modal');
    const demoBtn = document.getElementById('demoBtn');
    const modalClose = document.getElementById('modalClose');

    demoBtn.addEventListener('click', () => modal.classList.add('on'));
    modalClose.addEventListener('click', () => modal.classList.remove('on'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('on'); });

    // ── Init ──
    createDots();
    go(0);
    updateSim();
})();
