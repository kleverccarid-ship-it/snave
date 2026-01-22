const fs = require('fs');
const https = require('https');
const path = require('path');

const images = [
    // NÚCLEO CENTRAL
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884828/20260108_1005_Image_Generation_remix_01kef2791zecsryk04vv67dfve_bjundw.png", name: "central-chatgpt.png" },
    { url: "https://res.cloudinary.com/dfnyyi16w/image/upload/v1767971559/20260109_1010_Image_Generation_remix_01kehmw384ffhs7hg2ga9j3rnw_ffvcjh.png", name: "central-sora.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884829/20260108_1003_Image_Generation_remix_01kef23he7etv9azz9pcs1h84r_gysor6.png", name: "central-chatgpt-img.png" },

    // AGENTES MKT
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884911/20251208_0946_Futuristic_Script_Agent_remix_01kbz6qqq6ezhv79y066n386n8_upxchv.png", name: "mkt-youtube-script.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884914/20251208_1004_Depredador_con_Portapapeles_remix_01kbz7skyqfcj8np1znjpfkc4s_eptigb.png", name: "mkt-reels-title.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884916/20251208_0954_Cute_Futuristic_Predator_remix_01kbz76f7mfv5986anx15pczsz_wow6uh.png", name: "mkt-legends.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884911/20251208_1020_Adorable_Cartoon_Predator_remix_01kbz8p04wexms81qwhtsgrnt8_qc7msz.png", name: "mkt-pain-points.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884915/20251208_1016_Predator_Adorable_Futurista_remix_01kbz8e4qpfg0bnme75k956rfe_fdkby0.png", name: "mkt-youtube-titles.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884909/depre_vtcmfu.png", name: "mkt-email.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884911/20251208_1017_Agente_Futurista_Agradable_remix_01kbz8g6r9fbgt1s2536wzq2ae_aieyqi.png", name: "mkt-social.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884910/20251208_1021_Cute_Futuristic_Predator_remix_01kbz8rzf8fajv5gmnbvtqxwf1_iknhyi.png", name: "mkt-carousel.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767884912/20251208_1110_Texto_Elevado_y_Claro_remix_01kbzbgxvwemq9rxjzp6kynrwg_g7lsab.png", name: "mkt-static.png" },

    // AGENTES REDACCIÓN
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767886729/20251208_1034_Personaje_con_Armadura_Naranja_remix_01kbz9gyyhf2evdeyc0fbqptz9_fda1r6.png", name: "red-articles.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767886729/20251208_1029_Adorable_Tech_Predator_remix_01kbz964kaf13s6d42qdpnpb6p_s2glju.png", name: "red-thesis.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767886728/20251208_1216_Cute_Predator_Character_remix_01kbzfb9f6fxtv90jc6tw6az35_k9o3f2.png", name: "red-blogs.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767886729/20251208_1222_Mascota_Revisora_de_Textos_remix_01kbzfne71evc896crgxtsb60e_dblpqs.png", name: "red-copy-review.png" },
    { url: "https://res.cloudinary.com/dsgcreyfz/image/upload/v1767886730/20251208_1222_Personaje_Tecnol%C3%B3gico_Futurista_remix_01kbzfpazmfxf92et670zzwty0_yhzdqx.png", name: "red-writer.png" },

    // AGENTES NEGOCIOS
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887260/20251208_1309_Cartoon_Predator_Accountant_remix_01kbzjbhz7f7t9gqq6aza6gd9c_pjt0ju.png", name: "biz-accountant.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887260/20251208_1310_Cartoonish_3D_Alien_remix_01kbzjdwpgec4bpkw0d5e9s58t_v7npod.png", name: "biz-legal.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887260/20251208_1311_Predador_Adorable_Futurista_remix_01kbzjg8nhefrryv8nswwqteyn_vs6res.png", name: "biz-mission.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887260/20251208_1313_Futuristic_Cartoon_Predator_remix_01kbzjkwqkfre9wz36xznmjem9_jqjt09.png", name: "biz-plan.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887259/20251208_1316_Robot_Futurista_Adorable_remix_01kbzjqsacemzvxyngjwv9t2ry_niudah.png", name: "biz-sales-script.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887259/20251208_1319_Cartoon_Predator_Transformation_remix_01kbzjye4gfmhvwv7az060y2sw_js8504.png", name: "biz-finance.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887259/20251208_1318_Cute_Cartoon_Predator_remix_01kbzjwb0vfjka292rwrjy4d7j_zy4af0.png", name: "biz-delegate.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887260/20251208_1322_Robot_Futurista_Amigable_remix_01kbzk4hkqey9tf8gvzhkpzpys_g6capk.png", name: "biz-lawyer.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887260/20251208_1324_Adorable_Predator_Character_remix_01kbzk7556e9csq8jr0t4r34j3_hyoqvp.png", name: "biz-funnel.png" },

    // AGENTES PROFESIONES
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887673/20251208_1410_Adorable_Cartoon_Predator_remix_01kbznvt4qfdp874xwf12cpwqh_d5xgmk.png", name: "prof-coach.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887673/20251208_1411_Adorable_Predator_Cartoon_remix_01kbznxmj3f1gb241x27dqtpck_gstxka.png", name: "prof-teacher.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887673/20251208_1420_Agente_Nutricionista_Futurista_remix_01kbzpd1dae68t0xvhseq65xhf_apfiz8.png", name: "prof-nutrition.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887673/20251208_1418_Ingeniero_Extraterrestre_Divertido_remix_01kbzp9hwmfkfb2af1ywd2nq5t_o8hejw.png", name: "prof-engineer.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887674/20251208_1415_Adorable_Predator_Redesign_remix_01kbzp5e2fe6nsrk2d1nzbtvyc_chppgi.png", name: "prof-pharma.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887673/20251208_1422_Adorable_3D_Predator_remix_01kbzpggyafyft9fqhrzwe4pwd_ycsfzd.png", name: "prof-psych.png" },
    { url: "https://res.cloudinary.com/dys7ezigs/image/upload/v1767887673/20251208_1423_Cute_Cartoon_Predator_remix_01kbzpjbxrfryszmpzd780161a_qmwiez.png", name: "prof-therapist.png" },

    // GPT CURSOS
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888402/20251209_1215_Dise%C3%B1o_Futurista_Tecnol%C3%B3gico_remix_01kc21m7rsfrb8rft27vqxsztj_w5nipu.png", name: "course-optimizer.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888401/20251209_1234_Dise%C3%B1o_Futurista_3D_remix_01kc22qc05e8k8tt26579dpsnq_1_w2sv7b.png", name: "course-script.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888401/20251209_1214_Fondo_Futurista_Tecnol%C3%B3gico_remix_01kc21mdy4fftv4bvw2j8n2c5b_qjoo7v.png", name: "course-carousel.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888401/20251209_1224_Fondo_Futurista_Tecnol%C3%B3gico_remix_01kc225tp6f5m9qbrchrrd38tw_js1og2.png", name: "course-hook.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888402/20251209_1230_Dise%C3%B1o_Futurista_Instagram_remix_01kc22j1sjfvbb1xbgzcq56nap_lousyx.png", name: "course-stories-ig.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888402/20251209_1230_Dise%C3%B1o_Futurista_Tecnol%C3%B3gico_remix_01kc22gpnff98bp15apd8rjqyn_neplc2.png", name: "course-stories-sell.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888629/20251209_1307_Fondo_Futurista_y_Tecnol%C3%B3gico_remix_01kc24mar0fqxt4pk8k2e6vrkn_uxheoh.png", name: "course-veo3.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888630/20251209_1316_Fondo_Futurista_Tecnol%C3%B3gico_remix_01kc255h22evs98tvrsmhnyecd_zlxcgl.png", name: "course-ads.png" },

    // FUNCIONES GENERALES
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888411/20251208_1608_Negociador_Salarial_remix_01kbzwjsxzed7rdqdhznfgtke0_cwqbzc.png", name: "gen-salary.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888417/20251208_1623_Robot_Lobo_Completo_remix_01kbzxewqrfs9bgz8nefrd7yyd_u3subs.png", name: "gen-legend.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888412/20251208_1617_Lobo_Espacial_Futurista_remix_01kbzx4saefwza81ak16ch9tjq_gxb0rk.png", name: "gen-launch.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888412/20251208_1615_Futuristic_Robotic_Wolf_remix_01kbzx0674estvc93w5gjq24q5_xus236.png", name: "gen-ab-test.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888412/20251208_1619_Lobo_Rob%C3%B3tico_Completo_remix_01kbzx78rfe0wbqzewhdp0ntj6_vhxtkd.png", name: "gen-vision-board.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888414/20251208_1621_Futuristic_Tech_Wolf_remix_01kbzxbyskfarbmk55t655h0e2_jl5am0.png", name: "gen-sell-pro.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888414/20251208_1626_Lobo_Futurista_Adorable_remix_01kbzxm6bce8msjprgpqr9ffce_f5rqzi.png", name: "gen-delegate-pro.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888415/20251208_1627_Futuristic_Wolf_Creator_remix_01kbzxq8avf81bkq008yybtzbb_ab2zfl.png", name: "gen-content.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888415/20251208_1629_Lobo_Futurista_Saludando_remix_01kbzxszbae8esh7geyycq5ggz_bb3yxg.png", name: "gen-viral.png" },
    { url: "https://res.cloudinary.com/dh6ddfcio/image/upload/v1767888415/20251208_1630_Futuristic_Wolf_Design_remix_01kbzxw9fsfmn89csz9fs1ketq_knyype.png", name: "gen-upsell.png" }
];

const downloadImage = (url, name) => {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            const filePath = path.join(__dirname, 'public/assets/bots', name);
            const fileStream = fs.createWriteStream(filePath);
            res.pipe(fileStream);
            fileStream.on('finish', () => {
                fileStream.close();
                console.log(`Downloaded ${name}`);
                resolve();
            });
        }).on('error', (err) => {
            console.error(`Error downloading ${name}:`, err);
            reject(err);
        });
    });
};

async function downloadAll() {
    for (const img of images) {
        await downloadImage(img.url, img.name);
    }
}

downloadAll();
