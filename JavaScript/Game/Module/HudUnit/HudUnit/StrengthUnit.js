"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.StrengthUnit = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    HudUnitBase_1 = require("../HudUnitBase"),
    HudUnitUtils_1 = require("../Utils/HudUnitUtils"),
    FlyStrengthItem_1 = require("./Strength/FlyStrengthItem"),
    FlyStrengthItemForMotorcycle_1 = require("./Strength/FlyStrengthItemForMotorcycle"),
    MotorcycleStrengthItem_1 = require("./Strength/MotorcycleStrengthItem"),
    StrengthItem_1 = require("./Strength/StrengthItem"),
    StrengthItemForAimisi_1 = require("./Strength/StrengthItemForAimisi"),
    strengthItemConfigMap = new Map([
        [1, StrengthItem_1.StrengthItem],
        [2, FlyStrengthItem_1.FlyStrengthItem],
        [3, FlyStrengthItemForMotorcycle_1.FlyStrengthItemForMotorcycle],
        [4, MotorcycleStrengthItem_1.MotorcycleStrengthItem],
        [5, StrengthItemForAimisi_1.StrengthItemForAimisi]
    ]),
    MAX_DELTA_TIME = 200,
    MIN_DELTA_OFFSET = .5,
    MAX_POS_OFFSET = 500,
    ITEM_OFFSET_X_BASE = 157,
    ITEM_OFFSET_X_INTERVAL = 105,
    normalIndex = [0, 1],
    swapIndex = [1, 0],
    specialNormalIndex = [2, 1],
    specialSwapIndex = [1, 2],
    special2NormalIndex = [3, 1],
    special2SwapIndex = [1, 3],
    FIRST_PERSON_OFFSETX = 600;
class StrengthUnit extends HudUnitBase_1.HudUnitBase {
    constructor() {
        super(...arguments), this.jma = new Vector2D_1.Vector2D, this.Wst = void 0, this.n$t = void 0, this
            .Rii = 0, this.Uii = 0, this.Aii = 0, this.Pii = 0, this.x5e = [], this.NRl = new Map, this.FRl = !
            1, this.UMg = !0, this.VRl = [0, 0], this.HHg = !1, this.QTp = !1, this.XTp = [0, 0], this.HRl =
            t => {
                this.jRl(), this.UpdateMotorBarState(this.Mmp)
            }, this.Mmp = !1, this.Rhm = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        super.OnStart(), this.x5e.push(this.GetItem(0)), this.x5e.push(this.GetItem(1)), this.x5e.push(this
                .GetItem(0)), this.x5e.push(this.GetItem(0)), this.InitTweenAnim(2), this.InitTweenAnim(3), this
            .AddStrengthItem(1, 0);
        var t = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("OverShoulderViewStrengthUnitPos");
        t && (this.XTp[0] = t[0] ?? 0, this.XTp[1] = t[1] ?? 0)
    }
    OnBeforeDestroy() {
        this.Wst = void 0, this.n$t = void 0, super.OnBeforeDestroy()
    }
    RefreshRoleData(t) {
        if (this.Wst !== t)
            if (this.Wst = t) {
                this.n$t = t.EntityHandle.Entity.GetComponent(3);
                for (const i of this.NRl.values()) i.RefreshRoleData(t)
            } else this.n$t = void 0
    }
    AddStrengthItem(t, i) {
        if (this.NRl.has(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "已经添加过该类型的体力条", [
            "strengthItemType", t
        ]);
        else if (i < 0 || 3 < i) Log_1.Log.CheckError() && Log_1.Log.Error("HudUnit", 17, "体力条位置参数非法", ["index",
            i
        ]);
        else {
            if (0 !== this.VRl[i]) {
                if (0 === i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("HudUnit", 17, "该位置已有其他体力条",
                    ["oldStrengthItemType", this.VRl[i]], ["newStrengthItemType", t]));
                var e = this.NRl.get(this.VRl[i]);
                e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "该位置已有其他体力条, 销毁旧体力条", [
                    "oldStrengthItemType", this.VRl[i]
                ], ["newStrengthItemType", t]), e.Destroy(), this.NRl.delete(this.VRl[i]))
            }
            var e = strengthItemConfigMap.get(t);
            e ? (this.VRl[i] = t, i = this.x5e[i], (e = new e)
                    .Init(i, this.Wst, this.HRl), this.NRl.set(t, e)) : Log_1.Log.CheckError() && Log_1.Log
                .Error("HudUnit", 17, "体力条类型没有对应的实现", ["strengthItemType", t])
        }
    }
    SetStandardBarMode(t = !0, i = !1) {
        var e;
        this.UMg === t && !i || (this.UMg = t, e = (t, i, e = !1) => {
            t = this.VRl[t];
            this.NRl.get(t)
                ?.SetEnableStrengthItem(i, e)
        }, this.$pp() ? (e(normalIndex[0], !1), e(specialNormalIndex[0], !1), e(special2NormalIndex[0],
            !0, i)) : (e(normalIndex[0], t), e(specialNormalIndex[0], !t), e(special2NormalIndex[0], !
            1)))
    }
    SwapPlace(t) {
        this.FRl !== t && (this.FRl = t, this.jRl())
    }
    jRl() {
        let t = !0;
        for (const i of this.VRl) this.NRl.get(i)
            ?.GetUiVisible() || (t = !1);
        if (t) this.FRl ? (this.StopTweenAnim(2), this.PlayTweenAnim(3)) : (this.StopTweenAnim(3), this
            .PlayTweenAnim(2));
        else {
            let t = void 0,
                i = 0,
                e = !0;
            for (const r of t = this.UMg ? this.FRl ? swapIndex : normalIndex : this.$pp() ? this.FRl ?
                    special2SwapIndex : special2NormalIndex : this.FRl ? specialSwapIndex :
                    specialNormalIndex) {
                var s = this.x5e[r],
                    h = this.VRl[r];
                this.NRl.get(h)
                    ?.GetUiVisible() && (s.SetAnchorOffsetX(ITEM_OFFSET_X_BASE + ITEM_OFFSET_X_INTERVAL * i), s
                        .SetAlpha(e ? 1 : .3), s.SetUIItemScale(Vector_1.Vector.OneVector), i++), e = !1
            }
        }
    }
    UpdateMotorBarState(t) {
        this.Mmp = t, this.Rhm && (this.SetStandardBarMode(!this.$pp(), !0), this.SwapPlace(!t))
    }
    SetDriving(t) {
        this.Rhm = t
    }
    $pp() {
        var t, i, e;
        return !!this.Rhm && (t = this.NRl.get(4)
            ?.IsShowOrShowing ?? !1, i = this.NRl.get(3)
            ?.IsShowOrShowing ?? !1, e = this.NRl.get(1)
            ?.IsShowOrShowing ?? !1, this.Mmp || i && t || !e)
    }
    SetFirstPersonState(t) {
        this.HHg = t
    }
    SetOverShoulderState(t) {
        this.QTp = t
    }
    Tick(t) {
        this.WRl(t);
        for (const i of this.NRl.values()) i.Tick(t)
    }
    WRl(t) {
        var i, e;
        this.GetActive() && (this.QTp ? this.Rii === this.XTp[0] && this.Uii === this.XTp[1] || (this.Rii = this
                .XTp[0], this.Uii = this.XTp[1], this.SetAnchorOffset(this.Rii, this.Uii)) : this.HHg ? this
            .Rii === FIRST_PERSON_OFFSETX && 0 === this.Uii || (this.Rii = FIRST_PERSON_OFFSETX, this.Uii =
                0, this.SetAnchorOffset(this.Rii, this.Uii)) : this.n$t && this.n$t.Actor?.IsValid() && (i =
                this.n$t.ActorLocation, HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(i,
                    this.jma)) && (i = this.jma.X, e = this.jma.Y, Math.abs(i - this.Rii) >
                MAX_POS_OFFSET || Math.abs(e - this.Uii) > MAX_POS_OFFSET ? (this.Rii = i, this.Uii = e,
                    this.SetAnchorOffset(this.Rii, this.Uii)) : (this.Aii = this.jii(t, i, this.Rii, this
                        .Aii), this.Pii = this.jii(t, e, this.Uii, this.Pii), i = this.Aii * t, e = this
                    .Pii * t, i < MIN_DELTA_OFFSET && i > -MIN_DELTA_OFFSET && e < MIN_DELTA_OFFSET && e > -
                    MIN_DELTA_OFFSET || (this.Rii += i, this.Uii += e, this.SetAnchorOffset(this.Rii, this
                        .Uii)))))
    }
    jii(t, i, e, s) {
        let h = i - e,
            r = !1;
        if (h < 0 && (h = -h, r = !0), h < 1) return 0;
        let o = 0;
        return o = t >= MAX_DELTA_TIME ? h / t : h / MAX_DELTA_TIME, r && (o = -o), MathUtils_1.MathUtils.Lerp(
            s, o, .5)
    }
}
exports.StrengthUnit = StrengthUnit;
//# sourceMappingURL=StrengthUnit.js.map
