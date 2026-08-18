"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Mail = void 0;
class Mail
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get MailId()
    {
        return this.mailid()
    }
    get JumpId()
    {
        return this.jumpid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMail(t, i)
    {
        return (i || new Mail).__init(t.readInt32(t.position()) + t.position(), t)
    }
    mailid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    jumpid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.Mail = Mail;
//# sourceMappingURL=Mail.js.map
