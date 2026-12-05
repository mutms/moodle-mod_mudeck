/**
 * Tell the server that the last slide was reached.
 *
 * @module     mod_mudeck/completion
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const n=()=>window.M?.util;async function i(e){const s="mod_mudeck/reachedend";n()?.js_pending?.(s);try{await fetch(e.url,{method:"POST",headers:{"Content-Type":"application/json","X-Moodle-Sesskey":e.sesskey},body:JSON.stringify({sesskey:e.sesskey}),keepalive:!0})}catch{}finally{n()?.js_complete?.(s)}}export{i as reportReachedEnd};
