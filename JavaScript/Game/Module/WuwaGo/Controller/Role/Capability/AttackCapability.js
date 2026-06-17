"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AttackCapability = void 0;
const CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    WuWaGoGlobal_1 = require("../../../WuWaGoGlobal"),
    WuWaGoUtil_1 = require("../../../WuWaGoUtil"),
    CapabilityBase_1 = require("./CapabilityBase"),
    DEFAULT_ATTACK_MONTAGE_ORIGINAL_FORWARD_CM = 700,
    ATTACK_RM_SCALE_MIN = .1,
    ATTACK_RM_SCALE_MAX = 5;
class AttackCapability extends CapabilityBase_1.CapabilityBase {
    Attack() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "角色发起攻击", ["attackerId", this.Role.Id]);
        const t = new CustomPromise_1.CustomPromise;
        let a = !1;
        const o = () => {
            a || (a = !0, t.SetResult())
        };
        this.Role.RegisterAttackHitListener(o);
        var i = (async () => {
            try {
                await this.Oc0()
            } finally {
                this.Role.UnregisterAttackHitListener(), a || (Log_1.Log.CheckError() && Log_1.Log
                    .Error("WuWaGo", 18,
                        "攻击动画未触发命中 Notify(AnimNotifyWuWaGoAttackHit)，请检查 montage 配置", [
                            "attackerId", this.Role.Id
                        ]), o()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18,
                    "角色攻击表现完成", ["attackerId", this.Role.Id])
            }
        })();
        return {
            HitOrFinished: t.Promise,
            Finished: i
        }
    }
    async Oc0() {
        var t = WuWaGoGlobal_1.WuWaGoGlobal.GetRoleAttackAnimations(this.RoleType),
            a = WuWaGoUtil_1.WuWaGoUtil.PickRandomMontage(t);
        if (a) {
            var o = this.yR0(a);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "准备播放攻击动画", ["attackerId", this.Role.Id], [
                "montage", a.GetName()
            ], ["rmScale", o]), this.Role.SetAnimRootMotionTranslationScale(o);
            try {
                await WuWaGoUtil_1.WuWaGoUtil.PlayMontageWithRootMotion(this.Role, a)
            } finally {
                this.Role.SetAnimRootMotionTranslationScale(1)
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "攻击动画未找到", ["attackerId", this.Role.Id], [
            "type", this.RoleType
        ], ["animationsNum", t.length])
    }
    yR0(t) {
        var a, o = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
        return o?.IsValid() ? (o = o.SingleGridSize / 2, (a = DEFAULT_ATTACK_MONTAGE_ORIGINAL_FORWARD_CM) <= 0 ?
            (Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "攻击 montage 原始 RM 位移配置非法，回退 scale=1", [
                "montage", t.GetName()
            ], ["originalCm", a]), 1) : (((o = o / a) < ATTACK_RM_SCALE_MIN || o > ATTACK_RM_SCALE_MAX) &&
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "攻击 RM scale 超出安全区间，已 clamp", [
                    "montage", t.GetName()
                ], ["raw", o]), Math.min(ATTACK_RM_SCALE_MAX, Math.max(ATTACK_RM_SCALE_MIN, o)))) : 1
    }
}
exports.AttackCapability = AttackCapability;
//# sourceMappingURL=AttackCapability.js.map
