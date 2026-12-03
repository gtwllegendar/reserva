document.addEventListener('DOMContentLoaded', () => {
    const SALAS_DATA = {
        executiva: {
            nome: 'Sala Executiva',
            capacidade: '12 pessoas',
            imagem: 'imagens/sala-executiva.jpg',
            equipamentos: [
                'TV 75" 4K Ultra HD com espelhamento sem fio',
                'Sistema de Videoconferência com câmera 4K e microfone omnidirecional',
                'Quadro de Vidro magnético com marcadores'
            ],
            recursos: [
                'Wi-Fi Corporativo Dedicado (1 Gbps)',
                'Ar-condicionado Dual Zone com controle digital',
                'Tomadas elétricas e portas USB-C embutidas na mesa',
                'Serviço de água e café sob solicitação'
            ],
            regras: 'Reserva máxima de 3 horas consecutivas por equipe. Ao encerrar a reunião, desligar a TV e a iluminação, apagar o quadro e deixar a mesa organizada para o próximo grupo.'
        },
        inovacao: {
            nome: 'Sala de Inovação',
            capacidade: '8 pessoas',
            imagem: 'imagens/sala-inovacao.jpg',
            equipamentos: [
                'Lousa Digital Interativa Touch 65"',
                'Projetor Full HD com tela retrátil',
                'Caixa de Som Bluetooth para dinâmicas'
            ],
            recursos: [
                'Mobiliário modular com rodízios para oficinas e brainstorms',
                'Kit completo de post-its, canetas e flipchart',
                'Iluminação dimerizável quente/fria',
                'Wi-Fi de Alta Velocidade'
            ],
            regras: 'As mesas e cadeiras podem ser reorganizadas livremente durante workshops, devendo retornar ao layout padrão ao término. Proibido o consumo de refeições completas no espaço.'
        },
        auditorio: {
            nome: 'Auditório Principal',
            capacidade: '40 pessoas',
            imagem: 'imagens/auditorio.jpg',
            equipamentos: [
                'Telão Retrátil Motorizado de 150" com projetor laser',
                '2 Microfones Sem Fio UHF de longo alcance',
                'Sistema de Som Ambiente profissional com mesa controladora'
            ],
            recursos: [
                'Palco elevado com púlpito equipado com HDMI/USB-C',
                'Climatização central de alta vazão',
                'Rede Wi-Fi para eventos (suporte até 80 dispositivos)',
                'Acessibilidade completa com rampa e lugares reservados'
            ],
            regras: 'Reservas devem ser feitas com no mínimo 48 horas de antecedência. Eventos com transmissão ao vivo exigem agendamento prévio com a equipe de TI pelo formulário de contato.'
        },
        agil: {
            nome: 'Sala de Reunião Ágil',
            capacidade: '6 pessoas',
            imagem: 'imagens/sala-agil.jpg',
            equipamentos: [
                'Monitor 55" 4K com conexão direta USB-C e HDMI',
                'Webcam Full HD com enquadramento automático',
                'Quadro Branco Magnético para sprints'
            ],
            recursos: [
                'Tratamento e isolamento acústico para chamadas',
                'Quadro Kanban magnético com ímãs coloridos',
                'Ar-condicionado split silencioso',
                'Wi-Fi Corporativo'
            ],
            regras: 'Espaço voltado para dailies, alinhamentos rápidos e entrevistas (duração recomendada de até 1 hora). Liberar a sala pontualmente ao final do horário reservado.'
        }
    };
    const RESERVAS_INICIAIS = [
        {
            id: 1,
            sala: 'Sala Executiva',
            responsavel: 'João Silva',
            email: 'joao.silva@empresa.com.br',
            data: '10/11/2026',
            horario: '14:00',
            status: 'Confirmada',
            observacoes: 'Reunião de alinhamento trimestral com diretoria.'
        },
        {
            id: 2,
            sala: 'Sala de Inovação',
            responsavel: 'Mariana Costa',
            email: 'mariana.costa@empresa.com.br',
            data: '11/11/2026',
            horario: '09:30',
            status: 'Confirmada',
            observacoes: 'Workshop de Design Thinking - equipe de produto.'
        },
        {
            id: 3,
            sala: 'Auditório Principal',
            responsavel: 'Carlos Mendes',
            email: 'carlos.mendes@empresa.com.br',
            data: '12/11/2026',
            horario: '16:00',
            status: 'Pendente',
            observacoes: 'Apresentação geral de resultados (aguardando confirmação de TI).'
        },
        {
            id: 4,
            sala: 'Sala de Reunião Ágil',
            responsavel: 'Fernanda Alves',
            email: 'fernanda.alves@empresa.com.br',
            data: '13/11/2026',
            horario: '10:00',
            status: 'Confirmada',
            observacoes: 'Daily e planejamento da Sprint 14.'
        },
        {
            id: 5,
            sala: 'Sala Executiva',
            responsavel: 'Ricardo Souza',
            email: 'ricardo.souza@empresa.com.br',
            data: '14/11/2026',
            horario: '15:30',
            status: 'Cancelada',
            observacoes: 'Reunião com fornecedor remarcada para próxima semana.'
        },
        {
            id: 6,
            sala: 'Sala de Inovação',
            responsavel: 'Juliana Pereira',
            email: 'juliana.pereira@empresa.com.br',
            data: '15/11/2026',
            horario: '11:00',
            status: 'Pendente',
            observacoes: 'Sessão de ideação para campanha de fim de ano.'
        }
    ];
    const STORAGE_KEY = 'reserva_facil_reservas_v1';
    let reservas = carregarReservas();
    let filtroAtual = 'Todas';
    let idReservaParaExcluir = null;
    let salaDetalhesAtual = null;
    const modalReservaEl = document.getElementById('modalReserva');
    const modalDetalhesEl = document.getElementById('modalDetalhes');
    const modalExclusaoEl = document.getElementById('modalExclusao');
    const modalSucessoEl = document.getElementById('modalSucesso');

    const modalReserva = new bootstrap.Modal(modalReservaEl);
    const modalDetalhes = new bootstrap.Modal(modalDetalhesEl);
    const modalExclusao = new bootstrap.Modal(modalExclusaoEl);
    const modalSucesso = new bootstrap.Modal(modalSucessoEl);
    const tabelaBody = document.getElementById('tabelaReservasBody');
    const emptyState = document.getElementById('emptyReservasState');
    const formReserva = document.getElementById('formReserva');
    const reservaSalaSelect = document.getElementById('reservaSala');
    const reservaDataInput = document.getElementById('reservaData');
    const formContato = document.getElementById('formContato');
    const contatoFeedback = document.getElementById('contatoFeedback');
    function carregarReservas() {
        try {
            const salvo = localStorage.getItem(STORAGE_KEY);
            if (salvo) {
                const parsed = JSON.parse(salvo);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed;
                }
            }
        } catch (err) {
            console.warn('Não foi possível acessar o localStorage:', err);
        }
        return [...RESERVAS_INICIAIS];
    }

    function salvarReservas() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
        } catch (err) {
            console.warn('Não foi possível salvar no localStorage:', err);
        }
    }
    function formatarDataBR(isoDate) {
        if (!isoDate || !isoDate.includes('-')) return isoDate;
        const [ano, mes, dia] = isoDate.split('-');
        return `${dia}/${mes}/${ano}`;
    }
    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str ?? '';
        return div.innerHTML;
    }
        switch (status) {
            case 'Confirmada':
                return '<span class="badge bg-success px-3 py-2 rounded-pill">Confirmada</span>';
            case 'Pendente':
                return '<span class="badge bg-warning text-dark px-3 py-2 rounded-pill">Pendente</span>';
            case 'Cancelada':
                return '<span class="badge bg-danger px-3 py-2 rounded-pill">Cancelada</span>';
            default:
                return `<span class="badge bg-secondary px-3 py-2 rounded-pill">${escapeHTML(status)}</span>`;
        }
    }
    function atualizarEstatisticas() {
        const total = reservas.length;
        const confirmadas = reservas.filter((r) => r.status === 'Confirmada').length;
        const pendentes = reservas.filter((r) => r.status === 'Pendente').length;

        document.getElementById('statTotalReservas').textContent = total;
        document.getElementById('statConfirmadas').textContent = confirmadas;
        document.getElementById('statPendentes').textContent = pendentes;
    }
    function renderizarTabela() {
        const listaFiltrada = filtroAtual === 'Todas'
            ? reservas
            : reservas.filter((r) => r.status === filtroAtual);

        tabelaBody.innerHTML = '';

        if (listaFiltrada.length === 0) {
            emptyState.classList.remove('d-none');
        } else {
            emptyState.classList.add('d-none');

            listaFiltrada.forEach((reserva) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="ps-4 fw-semibold text-dark">${escapeHTML(reserva.sala)}</td>
                    <td>${escapeHTML(reserva.responsavel)}</td>
                    <td>${escapeHTML(reserva.data)}</td>
                    <td>${escapeHTML(reserva.horario)}</td>
                    <td>${getStatusBadge(reserva.status)}</td>
                    <td class="pe-4 text-end">
                        <button type="button"
                                class="btn btn-sm btn-outline-danger btn-excluir-reserva"
                                data-id="${reserva.id}"
                                title="Excluir reserva">
                            <i class="bi bi-trash me-1"></i>Excluir
                        </button>
                    </td>
                `;
                tabelaBody.appendChild(tr);
            });
        }

        atualizarEstatisticas();
    }

  
    function configurarDataMinima() {
        const hoje = new Date();
        const yyyy = hoje.getFullYear();
        const mm = String(hoje.getMonth() + 1).padStart(2, '0');
        const dd = String(hoje.getDate()).padStart(2, '0');
        reservaDataInput.min = `${yyyy}-${mm}-${dd}`;
        if (!reservaDataInput.value) {
            reservaDataInput.value = `${yyyy}-${mm}-${dd}`;
        }
    }

    document.querySelectorAll('.btn-reservar, [data-bs-target="#modalReserva"]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const roomName = btn.getAttribute('data-room');
            formReserva.reset();
            formReserva.classList.remove('was-validated');
            configurarDataMinima();
            if (roomName) {
                reservaSalaSelect.value = roomName;
            }
            if (!btn.hasAttribute('data-bs-toggle')) {
                modalReserva.show();
            }
        });
    });
    document.querySelectorAll('.btn-detalhes').forEach((btn) => {
        btn.addEventListener('click', () => {
            const roomId = btn.getAttribute('data-room-id');
            const sala = SALAS_DATA[roomId];
            if (!sala) return;

            salaDetalhesAtual = sala.nome;
            document.getElementById('modalDetalhesLabel').textContent = sala.nome;
            document.getElementById('detalhesCapacidade').innerHTML = `<i class="bi bi-people-fill me-1"></i>${escapeHTML(sala.capacidade)}`;

            const fotoEl = document.getElementById('detalhesFoto');
            fotoEl.src = sala.imagem;
            fotoEl.alt = `Foto ampliada da ${sala.nome}`;

            const eqList = document.getElementById('detalhesEquipamentos');
            eqList.innerHTML = sala.equipamentos.map((item) => `<li>${escapeHTML(item)}</li>`).join('');

            const recList = document.getElementById('detalhesRecursos');
            recList.innerHTML = sala.recursos.map((item) => `<li>${escapeHTML(item)}</li>`).join('');

            document.getElementById('detalhesRegras').textContent = sala.regras;

            modalDetalhes.show();
        });
    });
    document.getElementById('btnReservarDosDetalhes').addEventListener('click', () => {
        modalDetalhes.hide();
        modalDetalhesEl.addEventListener('hidden.bs.modal', function handler() {
            modalDetalhesEl.removeEventListener('hidden.bs.modal', handler);
            formReserva.reset();
            formReserva.classList.remove('was-validated');
            configurarDataMinima();
            if (salaDetalhesAtual) {
                reservaSalaSelect.value = salaDetalhesAtual;
            }
            modalReserva.show();
        });
    });
    formReserva.addEventListener('submit', (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!formReserva.checkValidity()) {
            formReserva.classList.add('was-validated');
            return;
        }

        const novaReserva = {
            id: Date.now(),
            sala: reservaSalaSelect.value,
            responsavel: document.getElementById('reservaNome').value.trim(),
            email: document.getElementById('reservaEmail').value.trim(),
            data: formatarDataBR(reservaDataInput.value),
            horario: document.getElementById('reservaHorario').value,
            status: 'Confirmada',
            observacoes: document.getElementById('reservaObservacoes').value.trim()
        };

        reservas.unshift(novaReserva);
        salvarReservas();
        if (filtroAtual !== 'Todas') {
            filtroAtual = 'Todas';
            document.querySelectorAll('.filter-status-btn').forEach((b) => {
                b.classList.toggle('active', b.getAttribute('data-status') === 'Todas');
            });
        }

        renderizarTabela();
        document.getElementById('sucessoDetalhes').textContent =
            `${novaReserva.sala} reservada para ${novaReserva.data} às ${novaReserva.horario}.`;

        modalReserva.hide();
        modalReservaEl.addEventListener('hidden.bs.modal', function onHidden() {
            modalReservaEl.removeEventListener('hidden.bs.modal', onHidden);
            formReserva.reset();
            formReserva.classList.remove('was-validated');
            modalSucesso.show();
        });
    });

    tabelaBody.addEventListener('click', (event) => {
        const btn = event.target.closest('.btn-excluir-reserva');
        if (!btn) return;

        const id = Number(btn.getAttribute('data-id'));
        const reserva = reservas.find((r) => r.id === id);
        if (!reserva) return;

        idReservaParaExcluir = id;
        document.getElementById('exclusaoResumo').innerHTML = `
            <strong>Sala:</strong> ${escapeHTML(reserva.sala)}<br>
            <strong>Responsável:</strong> ${escapeHTML(reserva.responsavel)}<br>
            <strong>Data e Horário:</strong> ${escapeHTML(reserva.data)} às ${escapeHTML(reserva.horario)}
        `;
        modalExclusao.show();
    });

    document.getElementById('btnConfirmarExclusao').addEventListener('click', () => {
        if (idReservaParaExcluir === null) return;

        reservas = reservas.filter((r) => r.id !== idReservaParaExcluir);
        idReservaParaExcluir = null;
        salvarReservas();
        renderizarTabela();
        modalExclusao.hide();
    });

    document.querySelectorAll('.filter-status-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-status-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            filtroAtual = btn.getAttribute('data-status');
            renderizarTabela();
        });
    });

    formContato.addEventListener('submit', (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!formContato.checkValidity()) {
            formContato.classList.add('was-validated');
            return;
        }

        contatoFeedback.classList.remove('d-none');
        contatoFeedback.classList.add('d-flex');
        formContato.reset();
        formContato.classList.remove('was-validated');

        setTimeout(() => {
            contatoFeedback.classList.add('d-none');
            contatoFeedback.classList.remove('d-flex');
        }, 6000);
    });
    const navbarCollapse = document.getElementById('navbarNav');
    document.querySelectorAll('#navbarNav .nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
    configurarDataMinima();
    renderizarTabela();
});
