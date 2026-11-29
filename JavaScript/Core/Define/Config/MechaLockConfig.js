"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaLockConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaLockConfig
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
    get ShapeType()
    {
        return this.shapetype()
    }
    get SearchDistance()
    {
        return this.searchdistance()
    }
    get MaxTargetCount()
    {
        return this.maxtargetcount()
    }
    get TargetCountPerSelection()
    {
        return this.targetcountperselection()
    }
    get TargetListUpdateMode()
    {
        return this.targetlistupdatemode()
    }
    get ContinueDetectWhenTargetFull()
    {
        return this.continuedetectwhentargetfull()
    }
    get ClearInvalidTargetsWhenTargetFull()
    {
        return this.clearinvalidtargetswhentargetfull()
    }
    get RefreshIntervalMs()
    {
        return this.refreshintervalms()
    }
    get TargetSocketName()
    {
        return this.targetsocketname()
    }
    get FilterFriend()
    {
        return this.filterfriend()
    }
    get CheckBlock()
    {
        return this.checkblock()
    }
    get RequireRenderedOnScreen()
    {
        return this.requirerenderedonscreen()
    }
    get CenterX()
    {
        return this.centerx()
    }
    get CenterY()
    {
        return this.centery()
    }
    get ExtentX()
    {
        return this.extentx()
    }
    get ExtentY()
    {
        return this.extenty()
    }
    get LockSceneItem()
    {
        return this.locksceneitem()
    }
    get SceneItemSocketName()
    {
        return this.sceneitemsocketname()
    }
    get SceneItemTag()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.sceneitemtagLength(); this.sceneitemtag, this)
    }
    get Output()
    {
        return this.output()
    }
    get OutputKey()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.outputkeyLength(); this.outputkey, this)
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMechaLockConfig(t, e)
    {
        return (e || new MechaLockConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shapetype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    searchdistance()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    maxtargetcount()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    targetcountperselection()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    targetlistupdatemode()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    continuedetectwhentargetfull()
    {
        var t = this.J7.__offset(this.z7, 16);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    clearinvalidtargetswhentargetfull()
    {
        var t = this.J7.__offset(this.z7, 18);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    refreshintervalms()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    targetsocketname(t)
    {
        var e = this.J7.__offset(this.z7, 22);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    filterfriend()
    {
        var t = this.J7.__offset(this.z7, 24);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    checkblock()
    {
        var t = this.J7.__offset(this.z7, 26);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    requirerenderedonscreen()
    {
        var t = this.J7.__offset(this.z7, 28);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    centerx()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    centery()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    extentx()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    extenty()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    locksceneitem()
    {
        var t = this.J7.__offset(this.z7, 38);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    sceneitemsocketname(t)
    {
        var e = this.J7.__offset(this.z7, 40);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetSceneitemtagAt(t)
    {
        return this.sceneitemtag(t)
    }
    sceneitemtag(t, e)
    {
        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, e) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sceneitemtagLength()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    output()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetOutputkeyAt(t)
    {
        return this.outputkey(t)
    }
    outputkey(t, e)
    {
        var i = this.J7.__offset(this.z7, 46);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, e) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    outputkeyLength()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.MechaLockConfig = MechaLockConfig;
//# sourceMappingURL=MechaLockConfig.js.map
