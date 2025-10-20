document.addEventListener('DOMContentLoaded', () => {
    const btnAgendamento = document.getElementById('btnsalvar');
    const btnCadastro = document.querySelector('button');

    if(btnAgendamento) {
        btnAgendamento.addEventListener('click', e => {
            e.preventDefault();
            const agendamento = {
                id: Date.now(),
                conveniado: document.querySelector('input[name="resposta"]:checked')?.value || null,
                servicos: [...document.querySelectorAll('input[name="respser"]:checked')].map(cb => cb.value),
                sintomas: document.getElementById('resptext')?.value.trim() || '',
                medico: document.getElementById('resmed')?.selectedOptions[0].text || '',
                criadoEm: new Date().toISOString()
            };
            const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
            agendamentos.push(agendamento);
            localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
            alert("Consulta agendada com sucesso!");
            document.querySelectorAll('input[name="resposta"], input[name="respser"]').forEach(i => i.checked = false);
            document.getElementById('resptext').value = '';
            document.getElementById('resmed').selectedIndex = 0;
        });
    }

    if(btnCadastro && !btnAgendamento) {
        btnCadastro.addEventListener('click', e => {
            e.preventDefault();
            const paciente = {
                id: Date.now(),
                nome: document.getElementById('nome')?.value.trim() || '',
                email: document.getElementById('email')?.value.trim() || '',
                telefone: document.getElementById('telefone')?.value.trim() || '',
                idade: document.getElementById('idade')?.value || '',
                data: document.getElementById('date')?.value || '',
                hora: document.getElementById('hora')?.value || '',
                especialidade: document.getElementById('especialidade')?.selectedOptions[0].text || '',
                criadoEm: new Date().toISOString()
            };
            const pacientes = JSON.parse(localStorage.getItem('pacientes') || '[]');
            pacientes.push(paciente);
            localStorage.setItem('pacientes', JSON.stringify(pacientes));
            alert("Cadastro realizado com sucesso!");
            ['nome','email','telefone','idade','date','hora'].forEach(id => document.getElementById(id).value = '');
            document.getElementById('especialidade').selectedIndex = 0;
        });
    }
});