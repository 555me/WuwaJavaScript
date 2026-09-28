"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalCasketModel = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Global_1 = require("../../Global");
ModelManager_1 = require("../../Manager/ModelManager");
ElementalCasketDefine_1 = require("./ElementalCasketDefine");
class ElementalCasketModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Collision = void 0;
        this.ReactionManager = void 0;
        this.uSy = void 0;
        this.Z$y = void 0;
        this.PlayerFieldElementalType = void 0;
        this.CoreOperating = !1;
        this.PlayerElementalCoreData = void 0;
        this.cSy = 0;
        this.FireElementalFieldBlockTarget = {
            IsBlockTarget: e => !!e?.IsValid() && e.GetCollisionObjectType() === QueryTypeDefine_1.KuroCollisionChannel.WorldStaticIgnoreBullet,
            TargetChannel: QueryTypeDefine_1.KuroCollisionChannel.WorldStaticIgnoreBullet
        };
        this.EoS = void 0;
        this.SceneItemFieldRenderMaskTimer = void 0;
        this.SceneItemFieldRenderMaskList = [];
        this.SceneItemFieldRenderMaskSlots = [];
        this.InternalElementalFieldActivatedControllers = void 0;
        this.InternalElementalFieldAllControllers = void 0;
        this.PlayerFieldSphere = void 0
    }
    get NeedPlayerDetectableSet()
    {
        return this.uSy || (this.uSy = new Set);
        this.uSy
    }
    get MonsterDetectableMap()
    {
        return this.Z$y || (this.Z$y = new Map);
        this.Z$y
    }
    get ElementalFieldActivatedControllers()
    {
        return this.InternalElementalFieldActivatedControllers || (this.InternalElementalFieldActivatedControllers = new Set);
        this.InternalElementalFieldActivatedControllers
    }
    get ElementalFieldAllControllers()
    {
        return this.InternalElementalFieldAllControllers || (this.InternalElementalFieldAllControllers = new Set);
        this.InternalElementalFieldAllControllers
    }
    get FireFieldBlockRequestCount()
    {
        return this.cSy
    }
    get PlayerElementalFieldBlockHolders()
    {
        return this.EoS || (this.EoS = new Set);
        this.EoS
    }
    AddPlayerElementalFieldBlockHolder(e)
    {
        var t = this.PlayerElementalFieldBlockHolders;
        i = 0 === t.size;
        return t.add(e), i
    }
    RemovePlayerElementalFieldBlockHolder(e)
    {
        var t = this.EoS;
        return t?.delete(e) ? 0 === t.size : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "RemovePlayerElementalFieldBlockHolder: not found", ["entityId", e], ["all", t]), !1)
    }
    OnClear()
    {
        return this.qFt(), !0
    }
    OnLeaveLevel()
    {
        return this.qFt(), !0
    }
    RequestFireFieldBlock()
    {
        4 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(ElementalCasketDefine_1.ELEMENTAL_CASKET_DEBUG_KEY) && UE.KismetSystemLibrary.PrintString(Global_1.Global.BaseCharacter, "RequestFireFieldBlock before: " + this.cSy, !0, !0);
        this.cSy++
    }
    ReleaseFireFieldBlock()
    {
        4 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(ElementalCasketDefine_1.ELEMENTAL_CASKET_DEBUG_KEY) && UE.KismetSystemLibrary.PrintString(Global_1.Global.BaseCharacter, "RequestFireFieldBlock before: " + this.cSy, !0, !0), 0 < this.cSy ? this.cSy-- : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "ReleaseFireFieldBlock: FireFieldBlockRequestCount is 0, 有不成对的")
    }
    qFt()
    {
        this.Collision?.Clear();
        this.Collision = void 0;
        this.ReactionManager?.Clear();
        this.ReactionManager = void 0;
        this.cSy = 0;
        this.uSy?.clear();
        this.uSy = void 0;
        this.PlayerElementalCoreData = void 0;
        this.CoreOperating = !1;
        this.SceneItemFieldRenderMaskList.length = 0;
        this.SceneItemFieldRenderMaskSlots.length = 0;
        this.InternalElementalFieldActivatedControllers?.clear();
        this.InternalElementalFieldActivatedControllers = void 0;
        this.InternalElementalFieldAllControllers?.clear();
        this.InternalElementalFieldAllControllers = void 0;
        this.EoS?.clear();
        this.EoS = void 0;
        this.PlayerFieldSphere = void 0;
        this.PlayerFieldElementalType = void 0
    }
}
exports.ElementalCasketModel = ElementalCasketModel;
//# sourceMappingURL=ElementalCasketModel.js.map
