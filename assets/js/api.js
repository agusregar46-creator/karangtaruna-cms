// =======================================
// api.js
// Helper untuk komunikasi dengan Google Apps Script
// =======================================

/**
 * GET Request
 * contoh:
 * apiGet("getPengurus")
 */
async function apiGet(action) {

    try {

        const res = await fetch(API_URL + "?action=" + action);

        if (!res.ok) {
            throw new Error("HTTP Error : " + res.status);
        }

        return await res.json();

    } catch (err) {

        console.error(err);

        return {
            status: false,
            message: err.message
        };

    }

}

/**
 * GET dengan parameter
 *
 * contoh:
 * apiRequest("addPengurus",{
 *   nama:"Agus",
 *   jabatan:"Ketua"
 * })
 */

async function apiRequest(action, params = {}) {

    const query = new URLSearchParams();

    query.append("action", action);

    Object.keys(params).forEach(key => {

        query.append(key, params[key]);

    });

    try {

        const res = await fetch(API_URL + "?" + query.toString());

        if (!res.ok) {

            throw new Error("HTTP Error : " + res.status);

        }

        return await res.json();

    } catch (err) {

        console.error(err);

        return {

            status: false,
            message: err.message

        };

    }

}