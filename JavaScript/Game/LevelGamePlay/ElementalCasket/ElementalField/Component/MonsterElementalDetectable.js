"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MonsterElementalDetectable = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ElementalCasketDefine_1 = require("../../ElementalCasketDefine");
class MonsterElementalDetectable
{
    constructor()
    {
        this.Wpy = "关卡.Common.匣子元素.水";
        this.E0 = 0;
        this.tWy = void 0;
        this.pKy = void 0;
        this.iWy = (e, t) =>
        {
            this.rWy(t)
        };
        this.oWy = () =>
        {
            ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterDetectable(this.E0)
        }
    }
    Init(e)
    {
        if (!e.IsInit) return !1;
        if (e.GetComponent(201)?.IsDead()) return !1;
        var t = e.GetComponent(3);
        r = t?.Actor;
        if (!r?.IsValid()) return !1;
        t = t?.Actor?.CapsuleComponent;
        if (!t) return !1;
        r = r.AddComponentByClass(UE.KuroFastCollisionShapeComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
        if (!r) return !1;
        this.pKy = r;
        var i = e.Id;
        i = (this.E0 = i, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.oWy); r.Kind = 2; r.Channel = ElementalCasketDefine_1.monsterDetectableChannel; r.QueryMask = ElementalCasketDefine_1.MONSTER_DETECTABLE_QUERY_MASK; r.CenterSource = 2; r.RotationSource = 2; r.SceneComponent = t, ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterDetectable(e.Id, [r]); e.GetComponent(225));
        return i && (this.rWy(i.HasTag(t = 1054232413)); this.tWy = i.ListenForTagAddOrRemove(t; this.iWy)), !0
    }
    Clear(e)
    {
        this.tWy && (this.tWy.EndTask(); this.tWy = void 0), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.oWy), ControllerHolder_1.ControllerHolder.ElementalCasketController.StopImmuneFieldReaction(this.E0), ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterDetectable(this.E0);
        this.E0 = 0;
        this.pKy?.IsValid() && this.pKy.K2_DestroyComponent(this.pKy)
    }
    GetElementalType()
    {
        return this.Wpy
    }
    rWy(e)
    {
        this.E0 && (e ? ControllerHolder_1.ControllerHolder.ElementalCasketController.StartImmuneFieldReaction(this.E0) : ControllerHolder_1.ControllerHolder.ElementalCasketController.StopImmuneFieldReaction(this.E0))
    }
}
exports.MonsterElementalDetectable = MonsterElementalDetectable;
//# sourceMappingURL=MonsterElementalDetectable.js.map
