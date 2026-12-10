<?php

/**
 * SMTP settings for contact.php. COPY to `contact.config.php` on the server and fill in.
 * `contact.config.php` is git-ignored and must NEVER be committed.
 *
 * cPanel: create a mailbox on the clinic's domain (e.g. site@medicinadefamilieoradea.ro) and use it to SEND.
 * The message goes TO the clinic's Yahoo address with Reply-To set to the patient: Yahoo's DMARC rejects
 * mail "from yahoo.com" sent by another server, so the From must be the domain mailbox.
 */

return [
    'smtp_host'   => '',                     // e.g. 'mail.medicinadefamilieoradea.ro'
    'smtp_port'   => 465,                    // 465 (ssl) or 587 (tls)
    'smtp_secure' => 'ssl',                  // 'ssl' | 'tls'
    'smtp_user'   => '',                     // e.g. 'site@medicinadefamilieoradea.ro'
    'smtp_pass'   => '',
    'mail_from'   => '',                     // defaults to smtp_user
    'mail_to'     => 'cmgenmed@yahoo.com',   // recipient(s), comma-separated
];
