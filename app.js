const SUPABASE_URL = "https://sfqjucoujptjchzcjvno.supabase.co";
const SUPABASE_KEY = "sb_publishable_9R3ZHKvEr5AEzUVRjsTtrg_BymxKezC";

async function simpan() {

  const perihal = document.getElementById("perihal").value;

  const nomor = await fetch(
    SUPABASE_URL + "/rest/v1/rpc/generate_nomor_surat",
    {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: "Bearer " + SUPABASE_KEY,
        "Content-Type": "application/json"
      }
    }
  ).then(r => r.text());

  await fetch(SUPABASE_URL + "/rest/v1/surat", {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: "Bearer " + SUPABASE_KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    },
    body: JSON.stringify({
      nomor_surat: nomor.replace(/"/g,""),
      perihal: perihal,
      jenis: "Keluar",
      tanggal: new Date()
    })
  });

  tampil();
}

async function tampil() {

  const data = await fetch(
    SUPABASE_URL + "/rest/v1/surat?select=*",
    {
      headers:{
        apikey: SUPABASE_KEY,
        Authorization:"Bearer "+SUPABASE_KEY
      }
    }
  ).then(r=>r.json());

  const list = document.getElementById("list");
  list.innerHTML="";

  data.forEach(s=>{
    list.innerHTML += `<li>${s.nomor_surat} - ${s.perihal}</li>`;
  });
}

tampil();