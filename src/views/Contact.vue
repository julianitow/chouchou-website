<template>
    <div id="contact">
        <div class="contact-container">
            <div class="contact-left">
                <h3 class="contact-title">Contact</h3>
                <p class="contact-info">
                    <strong>Adresse:</strong><br>
                    87 rue Turenne, 75003 Paris, France<br><br>
                    <strong>Email:</strong><br>
                    <a :href="'mailto:' + email + '?subject=[WEB] - Demande de contact'">{{ email }}</a><br><br>
                    <strong>Téléphone:</strong><br>
                    <a href="tel:+33765246101">+33 7 65 24 61 01</a>
                </p>
            </div>
            <div class="contact-right">
                <div style="width: 100%">
                    <iframe width="100%" height="450" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" src="https://maps.google.com/maps?width=100%25&amp;height=450&amp;hl=en&amp;q=87%20rue%20Turenne,%2075003%20Paris,%20France+(Ma%C3%AEtre%20Jager)&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed">
                        <a href="https://www.gps.ie/">gps systems</a>
                    </iframe>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Contact',
    data() {
        return {
            email: 'contact@cabinet-jager.avocat.fr'
        }
    }
};
</script>

<style scoped>
#contact {
    padding: 50px 20px;
}

.contact-container {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    max-width: 1200px;
    margin: 0 auto;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    background-color: #fff;
    padding: 20px;
    border-radius: 10px;
}

.contact-left {
    flex: 1;
    padding: 20px;
}

.contact-title {
    font-family: 'Saudagar', serif;
    font-size: 28px;
    margin-bottom: 20px;
    text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1);
    text-align: center;
    color: black;
}

.contact-info {
    font-size: 16px;
    line-height: 1.6;
    color: #333;
    text-align: left;
}

.contact-right {
    flex: 1.5;
    padding: 20px;
}

@media (max-width: 768px) {
    .contact-container {
        flex-direction: column;
    }
    
    .contact-right {
        margin-top: 20px;
    }
}
</style>
