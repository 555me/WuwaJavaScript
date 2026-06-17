"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    Log_1 = require("../../Core/Common/Log"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    ModelManager_1 = require("../Manager/ModelManager"),
    BulletUtil_1 = require("../NewWorld/Bullet/BulletUtil"),
    BaseSkillComponent_1 = require("../NewWorld/Character/Common/Component/Skill/BaseSkillComponent"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyReSkillEvent extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.子弹数据名 = void 0, this.子弹出生位置偏移 = void 0, this.子弹初速度偏移 = void 0, this.子弹id数组 =
            void 0, this.子弹出生位置偏移数组 = void 0, this.子弹初速度偏移数组 = void 0, this.使用子弹id数组 = !1, this.使用召唤者子弹 = !1,
            this.随机子弹权重数组 = void 0, this.传入当前实体位置 = !1, this.骨骼名字 = void 0, this.指定Tag的Component = void 0, this
            .通知实体子弹动画帧事件 = !1
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(s, r) {
        let n = s.GetOwner();
        if (n instanceof TsBaseCharacter_1.default || n instanceof TsBaseVehicle_1.default) {
            let s = n.GetEntityNoBlueprint();
            if (!s?.Valid) return !1;
            var o = s.GetComponent(226)
                ?.CreateAnimNotifyContent(r.GetName(), this.exportIndex),
                l = this.GetInitTransform(n);
            if (this.使用召唤者子弹) {
                var i = s.GetComponent(0)
                    .GetSummonerId();
                if (!(0 < i)) return !1;
                if (s = ModelManager_1.ModelManager.CreatureModel.GetEntity(i)
                    ?.Entity, n = s.GetComponent(3)
                    .Actor, !s?.Valid) return !1;
                if (!(n instanceof TsBaseCharacter_1.default)) return !1
            }
            i = s.GetComponent(44);
            if (!i?.Valid) return !1;
            var h = i.GetCurrentMontageCorrespondingSkillId(),
                a = 0 !== h ? h : i.GetSkillIdWithGroupId(BaseSkillComponent_1.SKILL_GROUP_MAIN),
                u = i.GetExtraTargetLocation(a);
            if (this.使用子弹id数组) {
                var e = this.子弹id数组.Num(),
                    h = this.GetRandomIndex(),
                    v = this.子弹出生位置偏移数组.Num(),
                    f = this.子弹初速度偏移数组.Num();
                if (0 <= h && h < e) {
                    if (!this.CanCreateBullet(n, r, h)) return !1;
                    let e = void 0,
                        t = void 0;
                    h < v && (e = this.子弹出生位置偏移数组.Get(h)), h < f && (t = this.子弹初速度偏移数组.Get(h)), this
                        .通知实体子弹动画帧事件 && EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1.EEventName
                            .PreBulletCreateFromAnimNotify);
                    i = BulletUtil_1.BulletUtil.CreateBulletFromAN(s, this.子弹id数组.Get(h), l, a, !1, o, u, e, t);
                    this.通知实体子弹动画帧事件 && EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1.EEventName
                        .PostBulletCreateFromAnimNotify, i)
                } else
                    for (let i = 0; i < e; i++)
                        if (this.CanCreateBullet(n, r, i)) {
                            let e = void 0,
                                t = void 0;
                            v > i && (e = this.子弹出生位置偏移数组.Get(i)), f > i && (t = this.子弹初速度偏移数组.Get(i)), this
                                .通知实体子弹动画帧事件 && EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1
                                    .EEventName.PreBulletCreateFromAnimNotify);
                            var _ = BulletUtil_1.BulletUtil.CreateBulletFromAN(s, this.子弹id数组.Get(i), l, a, !1,
                                o, u, e, t);
                            this.通知实体子弹动画帧事件 && EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1
                                .EEventName.PostBulletCreateFromAnimNotify, _)
                        }
            } else {
                if (!this.CanCreateBullet(n, r, 0)) return !1;
                this.通知实体子弹动画帧事件 && EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1.EEventName
                    .PreBulletCreateFromAnimNotify);
                h = BulletUtil_1.BulletUtil.CreateBulletFromAN(s, this.子弹数据名.toString(), l, a, !1, o, u, this
                    .子弹出生位置偏移, this.子弹初速度偏移);
                this.通知实体子弹动画帧事件 && EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1.EEventName
                    .PostBulletCreateFromAnimNotify, h)
            }
            return !0
        }
        if (!(this.使用子弹id数组 ? this.子弹id数组.Num() <= 0 : FNameUtil_1.FNameUtil.IsNothing(this.子弹数据名))) {
            i = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(n.GetWorld());
            if (2 === i || 4 === i) {
                h = UE.KismetSystemLibrary.GetOuterObject(this);
                const m = UE.KismetSystemLibrary.GetPathName(h);
                ResourceSystem_1.ResourceSystem.LoadTypeAsync("BPL_BulletPreview_C", () => {
                    if (this.使用子弹id数组) {
                        var t = this.子弹id数组,
                            i = t.Num(),
                            e = this.GetRandomIndex();
                        if (0 <= e && e < i) UE.BPL_BulletPreview_C.ShowBulletPreview(m, new UE.FName(t
                            .Get(e)), n, s, n.GetWorld(), void 0);
                        else
                            for (let e = 0; e < i; e++) UE.BPL_BulletPreview_C.ShowBulletPreview(m,
                                new UE.FName(t.Get(e)), n, s, n.GetWorld(), void 0)
                    } else UE.BPL_BulletPreview_C.ShowBulletPreview(m, this.子弹数据名, n, s, n.GetWorld(),
                        void 0)
                })
            }
        }
        return !1
    }
    GetNotifyName() {
        return "添加子弹"
    }
    GetInitTransform(e) {
        if (!this.传入当前实体位置) return new UE.TransformDouble;
        let t = void 0;
        var i;
        if (FNameUtil_1.FNameUtil.IsNothing(this.指定Tag的Component) ? t = e.Mesh : 0 < (i = e.GetComponentsByTag(
                UE.SceneComponent.StaticClass(), this.指定Tag的Component))
            .Num() && (t = i.Get(0)), t?.IsValid()) {
            if (FNameUtil_1.FNameUtil.IsNothing(this.骨骼名字)) return t.D_K2_GetComponentToWorld();
            if (t.DoesSocketExist(this.骨骼名字)) return t.D_GetSocketTransform(this.骨骼名字, 0)
        }
        return e.D_GetTransform()
    }
    GetRandomIndex() {
        var s = this.随机子弹权重数组.Num();
        if (!(s <= 0))
            if (s !== this.子弹id数组.Num()) Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 28,
                "随机子弹权重数量对不上！！");
            else {
                let t = 0;
                for (let e = 0; e < s; e++) {
                    var r = this.随机子弹权重数组.Get(e);
                    0 < r && (t += r)
                }
                let i = Math.random() * t;
                for (let e = 0; e < s; e++) {
                    var n = this.随机子弹权重数组.Get(e);
                    if (!(n <= 0) && (i -= n) <= 0) return e
                }
            } return -1
    }
    CanCreateBullet(e, t, i) {
        return !0
    }
}
exports.default = TsAnimNotifyReSkillEvent;
//# sourceMappingURL=TsAnimNotifyReSkillEvent.js.map
