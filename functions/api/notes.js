
function json(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store"
        }
    });
}

function getIstanbulDate() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Istanbul",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const values = Object.fromEntries(
        parts.map(part => [part.type, part.value])
    );

    return {
        year: Number(values.year),
        month: Number(values.month),
        day: Number(values.day)
    };
}

function getTargetYear() {
    return getIstanbulDate().year + 1;
}

export async function onRequestGet({ env }) {
    if (!env.DB) {
        return json({ error: "Database binding DB is missing." }, 500);
    }

    const today = getIstanbulDate();
    const isOpen = today.month === 1 && today.day === 1;

    if (!isOpen) {
        return json({
            isOpen: false,
            notes: [],
            message: "Yeni yıl mesajları yalnızca 1 Ocak günü görüntülenebilir."
        });
    }

    const result = await env.DB.prepare(`
        SELECT id, display_name, message, is_anonymous, created_at
        FROM new_year_notes
        WHERE target_year = ? AND status = 'approved'
        ORDER BY created_at DESC
        LIMIT 200
    `).bind(today.year).all();

    return json({
        isOpen: true,
        year: today.year,
        notes: result.results || []
    });
}

export async function onRequestPost({ request, env }) {
    if (!env.DB) {
        return json({ error: "Database binding DB is missing." }, 500);
    }

    const contentLength = Number(
        request.headers.get("content-length") || 0
    );

    if (contentLength > 8000) {
        return json({ error: "İstek çok büyük." }, 413);
    }

    let body;

    try {
        body = await request.json();
    } catch {
        return json({ error: "Geçersiz JSON verisi." }, 400);
    }

    const message = typeof body.message === "string"
        ? body.message.trim()
        : "";

    const isAnonymous = body.isAnonymous === true;

    const displayName = isAnonymous
        ? "Anonim"
        : (typeof body.displayName === "string"
            ? body.displayName.trim()
            : "");

    if (!message || message.length > 500) {
        return json({
            error: "Mesaj 1–500 karakter arasında olmalı."
        }, 400);
    }

    if (!isAnonymous && (!displayName || displayName.length > 30)) {
        return json({
            error: "İsim 1–30 karakter arasında olmalı."
        }, 400);
    }

    const id = crypto.randomUUID();
    const targetYear = getTargetYear();

    await env.DB.prepare(`
        INSERT INTO new_year_notes
        (id, display_name, message, is_anonymous, target_year, status)
        VALUES (?, ?, ?, ?, ?, 'pending')
    `).bind(
        id,
        displayName,
        message,
        isAnonymous ? 1 : 0,
        targetYear
    ).run();

    return json({
        success: true,
        message: "Notun alındı! Yayınlanmadan önce kontrol edilecek.",
        targetYear
    }, 201);
}
