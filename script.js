document.addEventListener('DOMContentLoaded', function () {
    const camps = [
        { name: 'Amravati Life Saver Blood Donation Camp', location: 'Irwin Hospital Campus, Amravati', pincode: '444601', date: '15 October 2026', time: '9:00 AM – 4:00 PM', organizer: 'Amravati Life Saver Foundation', contact: '0721-2663337' },
        { name: 'Youth for Life Blood Donation Camp', location: 'Sant Gadge Baba Amravati University', pincode: '444602', date: '18 October 2026', time: '10:00 AM – 3:00 PM', organizer: 'Youth for Life Foundation', contact: '9876543210' },
        { name: 'Amravati Community Blood Camp', location: 'Badnera Road, Amravati', pincode: '444605', date: '22 October 2026', time: '9:30 AM – 3:30 PM', organizer: 'Amravati Community Group', contact: '9823456789' },
        { name: 'Give Life Blood Donation Drive', location: 'Rajapeth, Amravati', pincode: '444605', date: '25 October 2026', time: '9:00 AM – 2:00 PM', organizer: 'Give Life Amravati', contact: '9765432108' },
        { name: 'Students Blood Donation Camp', location: 'Amravati City', pincode: '444601', date: '29 October 2026', time: '10:00 AM – 4:00 PM', organizer: 'Amravati Student Welfare Group', contact: '9898989898' },
        { name: 'Hope for Life Blood Donation Camp', location: 'Dastur Nagar, Amravati', pincode: '444606', date: '2 November 2026', time: '9:00 AM – 4:00 PM', organizer: 'Hope for Life Foundation', contact: '9812345678' }
    ];


    const campsGrid = document.getElementById('campsGrid');
    const locationFilter = document.getElementById('locationFilter');
    const noResults = document.createElement('p');
    noResults.className = 'no-results';
    noResults.setAttribute('role', 'status');
    noResults.textContent = 'No example camps match your search.';
    campsGrid.after(noResults);

    const modal = document.createElement('dialog');
    modal.className = 'modal';
    modal.setAttribute('aria-labelledby', 'modalTitle');
    modal.innerHTML = '<button type="button" class="close" aria-label="Close registration preview">&times;</button><h2 id="modalTitle">Registration preview</h2><p id="selectedCamp"></p><p>This is a demonstration. No details are sent or saved.</p><form id="donorForm"><div class="field"><label for="donorName">Full name</label><input id="donorName" name="name" autocomplete="name" maxlength="100" required></div><div class="field"><label for="donorEmail">Email</label><input id="donorEmail" name="email" type="email" autocomplete="email" maxlength="254" required></div><div class="field"><label for="donorPhone">Phone</label><input id="donorPhone" name="phone" type="tel" autocomplete="tel" maxlength="30" required></div><button type="submit" class="btn">Preview details</button></form><p id="thankYou" role="status" hidden></p>';
    document.body.appendChild(modal);
    const form = modal.querySelector('form');
    const thankYou = modal.querySelector('#thankYou');
    let opener;

    modal.querySelector('.close').addEventListener('click', () => modal.close());
    modal.addEventListener('close', () => {
        form.reset();
        for (const input of form.querySelectorAll('input')) input.setCustomValidity('');
        thankYou.textContent = '';
        thankYou.hidden = true;
        if (opener?.isConnected) opener.focus();
    });
    modal.addEventListener('click', event => {
        const bounds = modal.getBoundingClientRect();
        if (event.target === modal && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) modal.close();
    });
    form.addEventListener('input', event => {
        if (event.target instanceof HTMLInputElement) event.target.setCustomValidity('');
        thankYou.hidden = true;
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        for (const input of form.querySelectorAll('input')) {
            input.setCustomValidity(input.value.trim() ? '' : 'Enter a value, not only spaces.');
        }
        if (!form.reportValidity()) return;
        const name = form.elements.namedItem('name').value.trim();
        const email = form.elements.namedItem('email').value.trim();
        const phone = form.elements.namedItem('phone').value.trim();
        thankYou.textContent = 'Preview for ' + name + ': ' + email + ', ' + phone + '. Your registration has not been sent. This demonstration does not save your details.';
        thankYou.hidden = false;
    });

    function renderCamps(filter) {
        const query = filter.trim().toLowerCase();
        const filtered = camps.filter(camp => [camp.name, camp.location, camp.organizer, camp.pincode].some(value => value.toLowerCase().includes(query)));
        campsGrid.replaceChildren();
        noResults.style.display = filtered.length ? 'none' : 'block';
        for (const camp of filtered) {
            const card = document.createElement('article');
            card.className = 'camp-card';
            const heading = document.createElement('h2');
            heading.className = 'camp-header';
            heading.textContent = camp.name;
            const body = document.createElement('div');
            body.className = 'camp-body';
            for (const [label, value] of [['Location', camp.location], ['Pincode', camp.pincode], ['Date', camp.date], ['Time', camp.time], ['Organizer', camp.organizer], ['Example contact', camp.contact]]) {
                const row = document.createElement('p');
                row.className = 'field';
                row.textContent = label + ': ' + value;
                body.appendChild(row);
            }
            const footer = document.createElement('div');
            footer.className = 'camp-footer';
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'btn';
            button.textContent = 'Preview registration';
            button.addEventListener('click', () => {
                opener = button;
                modal.querySelector('#selectedCamp').textContent = camp.name;
                modal.showModal();
            });
            footer.appendChild(button);
            card.append(heading, body, footer);
            campsGrid.appendChild(card);
        }
    }

    renderCamps('');
    locationFilter.addEventListener('input', event => renderCamps(event.target.value));
});
