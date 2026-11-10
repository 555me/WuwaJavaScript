"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolLetterPage = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolLetterPage
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get Paragraph()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.paragraphLength(); this.paragraph, this)
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsSolarSchoolLetterPage(t, r)
    {
        return (r || new SolarSchoolLetterPage).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetParagraphAt(t)
    {
        return this.paragraph(t)
    }
    paragraph(t, r)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, r) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    paragraphLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.SolarSchoolLetterPage = SolarSchoolLetterPage;
//# sourceMappingURL=SolarSchoolLetterPage.js.map
