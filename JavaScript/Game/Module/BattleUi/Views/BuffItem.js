"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BuffItem = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../Core/Common/Time"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    BattleUiControl_1 = require("../BattleUiControl"),
    BuffItemBase_1 = require("./BuffItemBase"),
    CLOSE_ANIM_TIME = 200,
    FADE_ANIM_PERCENT = .2,
    BUFF = "1",
    DEBUFF = "2";
class BuffItem extends BuffItemBase_1.BuffItemBase {
    constructor(t) {
        super(), this.Hnt = void 0, this.Ust = void 0, this.gKl = void 0, this.Ast = void 0, this.Pst = void 0,
            this.i0o = void 0, this.g4u = void 0, this.C4u = void 0, this.p4u = void 0, this.Ngd = void 0, this
            .Vgd = !1, this.xst = "", this.fKl = 0, this.v4u = !1, this.wst = 0, this.Bst = -0, this.bst =
            void 0, this.qst = void 0, this.Ega = void 0, this.Gst = 0, this.Nst = !1;
        t = BattleUiControl_1.BattleUiControl.Pool.GetBuffItem(t);
        this.CreateThenShowByActor(t)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [3, UE.UIText],
            [2, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UISprite],
            [10, UE.UITexture],
            [12, UE.UISprite],
            [11, UE.UISprite],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ]
    }
    OnStart() {
        this.Ust = this.GetTexture(1), this.gKl = this.GetTexture(10), this.Ast = this.GetText(3), this.Pst =
            this.GetSprite(2), this.i0o = this.GetSprite(9), this.g4u = this.GetSprite(12), this.C4u = this
            .GetSprite(11), this.Ngd = this.GetItem(14), this.Est(5), this.Est(6), this.Est(7), this.Est(13)
    }
    Activate(t, i, s = !1, h = 0) {
        GlobalData_1.GlobalData.IsPlayInEditor && this.RootActor?.SetActorLabel("buffItem_" + t.Id), this.bst =
            i;
        var e = t.Parameters.length;
        let o = 0,
            r = (3 < e && "" !== t.Parameters[3] && (o = Number(t.Parameters[3])), this.Ost(t.Path, o,
                void 0 === i), i ? (this.SetNum(i.StackCount), i.Duration <= 0 || this.Vgd ? this.Fst(1) :
                this.Fst(i.GetRemainDuration() / i.Duration)) : (1 < h ? this.SetNum(h) : this.SetNum(1),
                this.Fst(1)), void 0);
        0 < e && (r = t.Parameters[0]), this.GetSprite(8)
            ?.SetUIActive(r === BUFF), this.GetSprite(4)
            ?.SetUIActive(r === DEBUFF), 1 < e && "" !== t.Parameters[1] ? this.Vst(t.Parameters[1]) : this
            .Vst(), 2 < e && "" !== t.Parameters[2] ? this.yga(t.Parameters[2]) : this.yga(), this.SetUiActive(!
                0), this.Gnt(6), s ? this.bnt(5) : (this.RootItem?.SetAlpha(1), this.RootItem?.SetUIItemScale(
                Vector_1.Vector.OneVector))
    }
    ActivateExceedTip() {
        this.Ust.SetUIActive(!1), this.gKl.SetUIActive(!1), this.Ast.SetText("");
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_IconpropertyEllipses_UI");
        this.Ost(t, -1, !1), this.p4u?.SetFillAmount(0)
    }
    Ost(t, i, s) {
        var h;
        this.xst === t && this.fKl === i && this.v4u === s || (this.xst = t, this.fKl = i, this.v4u = s, h =
            3 === i || 4 === i, this.Vgd = 2 === i || 4 === i, this.Ngd.SetUIActive(h), this.Ust
            .SetUIActive(!1), this.gKl.SetUIActive(!1), 1 === i ? (this.i0o.SetUIActive(!1), this.Pst
                .SetUIActive(!1), this.C4u.SetUIActive(!1), this.g4u.SetUIActive(!1), this.SetTextureByPath(
                    t, this.gKl, void 0, t => {
                        t && this.gKl?.SetUIActive(!0)
                    })) : (i = h, this.i0o.SetUIActive(!s && !i), this.Pst.SetUIActive(!s), this.C4u
                .SetUIActive(s && !i), this.g4u.SetUIActive(s), this.SetTextureByPath(t, this.Ust, void 0,
                    t => {
                        t && this.Ust?.SetUIActive(!0)
                    }), this.p4u = s ? this.g4u : this.Pst, this.Bst = -1))
    }
    SetNum(t) {
        t !== this.wst && (t > this.wst && 0 < this.wst && this.bnt(5), (this.wst = t) <= 1 ? this.Ast.SetText(
            "") : this.Ast.SetText(t.toString()))
    }
    Fst(t) {
        t !== this.Bst && (this.Bst = t, this.p4u?.SetFillAmount(t), this.Hst(t <= FADE_ANIM_PERCENT))
    }
    Hst(t) {
        this.Nst !== t && ((this.Nst = t) ? this.bnt(7) : (this.Gnt(7), this.GetItem(0)
            ?.SetAlpha(1)))
    }
    Vst(t) {
        t ? this.p4u?.SetColor(UE.Color.FromHex(t)) : (this.qst || (this.qst = UE.Color.FromHex("FFFFFF7F")),
            this.p4u?.SetColor(this.qst))
    }
    yga(t) {
        t !== this.Ega && ((this.Ega = t) ? this.Ust.SetColor(UE.Color.FromHex(t)) : this.Ust.SetColor(
            ColorUtils_1.ColorUtils.ColorWhile))
    }
    Tick(t) {
        this.bst && (0 < this.bst.Duration && !this.Vgd && this.Fst(this.bst.GetRemainDuration() / this.bst
            .Duration), this.SetNum(this.bst.StackCount))
    }
    TickHiding(t) {
        return this.Gst > Time_1.Time.Now || (this.Gnt(6), this.SetUiActive(!1), !1)
    }
    Deactivate() {
        this.Gnt(5), this.RootItem?.SetUIItemScale(Vector_1.Vector.OneVector), this.Gnt(6), this.Hst(!1), this
            .SetUiActive(!1)
    }
    DeactivateWithCloseAnim() {
        this.Gnt(5), this.RootItem?.SetUIItemScale(Vector_1.Vector.OneVector), this.Hst(!1), this.bnt(6), this
            .Gst = Time_1.Time.Now + CLOSE_ANIM_TIME
    }
    PlayAddBuffAnim() {
        this.bnt(13)
    }
    OnBeforeHide() {
        this.Hst(!1)
    }
    DestroyOverride() {
        return this.RootActor && (this.Ega && this.Ust && (this.Ust.SetColor(ColorUtils_1.ColorUtils
            .ColorWhile), this.Ega = void 0), BattleUiControl_1.BattleUiControl.Pool.RecycleBuffItem(
            this.RootActor)), !0
    }
    Est(t) {
        var i = [],
            s = this.GetItem(t)
            .GetOwner()
            .K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
            h = s.Num();
        for (let t = 0; t < h; t++) i.push(s.Get(t));
        this.Hnt || (this.Hnt = new Map), this.Hnt.set(t, i)
    }
    bnt(t) {
        t = this.Hnt?.get(t);
        if (t)
            for (const i of t) i.Play()
    }
    Gnt(t) {
        t = this.Hnt?.get(t);
        if (t)
            for (const i of t) i.Stop()
    }
}
exports.BuffItem = BuffItem;
//# sourceMappingURL=BuffItem.js.map
