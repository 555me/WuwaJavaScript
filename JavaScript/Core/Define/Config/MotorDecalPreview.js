"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorDecalPreview = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorDecalPreview
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get StickerId()
    {

        return this.stickerid()
    }
    get PreviewPath()
    {

        return this.previewpath()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMotorDecalPreview(t, e)
    {

        return (e || new MotorDecalPreview).__init(t.readInt32(t.position()) + t.position(), t)
    }
    stickerid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    previewpath(t)
    {

        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.MotorDecalPreview = MotorDecalPreview;
//# sourceMappingURL=MotorDecalPreview.js.map
