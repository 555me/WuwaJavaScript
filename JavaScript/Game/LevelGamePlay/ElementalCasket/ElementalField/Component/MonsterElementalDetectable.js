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
        this.nIy = "关卡.Common.匣子元素.水";
        this.E0 = 0;
        this.$oS = void 0;
        this.YsS = void 0;
        this.WoS = (e, t) =>
        {
            this.KoS(t)
        };
        this.QoS = () =>
        {
            ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterDetectable(this.E0)
        }
    }
    Init(e)
    {
        if (!e.IsInit) return !1;
        if (e.GetComponent(205)?.IsDead()) return !1;
        var t = e.GetComponent(3);
        r = t?.Actor;
        if (!r?.IsValid()) return !1;
        t = t?.Actor?.CapsuleComponent;
        if (!t) return !1;
        r = r.AddComponentByClass(UE.KuroFastCollisionShapeComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
        if (!r) return !1;
        this.YsS = r;
        var i = e.Id;
        i = (this.E0 = i, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.QoS); r.Kind = 2; r.Channel = ElementalCasketDefine_1.monsterDetectableChannel; r.QueryMask = ElementalCasketDefine_1.MONSTER_DETECTABLE_QUERY_MASK; r.CenterSource = 2; r.RotationSource = 2; r.SceneComponent = t, ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterDetectable(e.Id, [r]); e.GetComponent(229));
        return i && (this.KoS(i.HasTag(t = 1054232413)); this.$oS = i.ListenForTagAddOrRemove(t; this.WoS)), !0
    }
    Clear(e)
    {
        this.$oS && (this.$oS.EndTask(); this.$oS = void 0), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.QoS), ControllerHolder_1.ControllerHolder.ElementalCasketController.StopImmuneFieldReaction(this.E0), ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterDetectable(this.E0);
        this.E0 = 0;
        this.YsS?.IsValid() && this.YsS.K2_DestroyComponent(this.YsS)
    }
    GetElementalType()
    {
        return this.nIy
    }
    KoS(e)
    {
        this.E0 && (e ? ControllerHolder_1.ControllerHolder.ElementalCasketController.StartImmuneFieldReaction(this.E0) : ControllerHolder_1.ControllerHolder.ElementalCasketController.StopImmuneFieldReaction(this.E0))
    }
}
exports.MonsterElementalDetectable = MonsterElementalDetectable;
//# sourceMappingURL=MonsterElementalDetectable.js.map
