"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BuffItem = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../Core/Common/Time"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    BattleUiControl_1 = require("../BattleUiControl"),
    CLOSE_ANIM_TIME = 200,
    FADE_ANIM_PERCENT = .2,
    BUFF = "1",
    DEBUFF = "2";
class BuffItem extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.Hnt = void 0, this.Ust = void 0, this.gKl = void 0, this.Ast = void 0, this.Pst = void 0, this.i0o = void 0, this.g4u = void 0, this.C4u = void 0, this.p4u = void 0, this.Ngd = void 0, this.Vgd = !1, this.xst = "", this.fKl = 0, this.v4u = !1, this.wst = 0, this.Bst = -0, this.bst = void 0, this.qst = void 0, this.Ega = void 0, this.Gst = 0, this.Nst = !1;
        i = BattleUiControl_1.BattleUiControl.Pool.GetBuffItem(i);
        this.CreateThenShowByActor(i)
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
        this.Ust = this.GetTexture(1), this.gKl = this.GetTexture(10), this.Ast = this.GetText(3), this.Pst = this.GetSprite(2), this.i0o = this.GetSprite(9), this.g4u = this.GetSprite(12), this.C4u = this.GetSprite(11), this.Ngd = this.GetItem(14), this.Est(5), this.Est(6), this.Est(7), this.Est(13)
    }
    Activate(i, t, s = !1, h = 0) {
        GlobalData_1.GlobalData.IsPlayInEditor && this.RootActor?.SetActorLabel("buffItem_" + i.Id), this.bst = t;
        var e = i.Parameters.length;
        let o = 0,
            r = (3 < e && "" !== i.Parameters[3] && (o = Number(i.Parameters[3])), this.Ost(i.Path, o, void 0 === t), t ? (this.SetNum(t.StackCount), t.Duration <= 0 || this.Vgd ? this.Fst(1) : this.Fst(t.GetRemainDuration() / t.Duration)) : (1 < h ? this.SetNum(h) : this.SetNum(1), this.Fst(1)), void 0);
        0 < e && (r = i.Parameters[0]), this.GetSprite(8)?.SetUIActive(r === BUFF), this.GetSprite(4)?.SetUIActive(r === DEBUFF), 1 < e && "" !== i.Parameters[1] ? this.Vst(i.Parameters[1]) : this.Vst(), 2 < e && "" !== i.Parameters[2] ? this.yga(i.Parameters[2]) : this.yga(), this.SetUiActive(!0), this.Gnt(6), s ? this.bnt(5) : (this.RootItem?.SetAlpha(1), this.RootItem?.SetUIItemScale(Vector_1.Vector.OneVector))
    }
    ActivateExceedTip() {
        this.Ust.SetUIActive(!1), this.gKl.SetUIActive(!1), this.Ast.SetText("");
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_IconpropertyEllipses_UI");
        this.Ost(i, -1, !1), this.p4u?.SetFillAmount(0)
    }
    Ost(i, t, s) {
        var h;
        this.xst === i && this.fKl === t && this.v4u === s || (this.xst = i, this.fKl = t, this.v4u = s, h = 3 === t || 4 === t, this.Vgd = 2 === t || 4 === t, this.Ngd.SetUIActive(h), this.Ust.SetUIActive(!1), this.gKl.SetUIActive(!1), 1 === t ? (this.i0o.SetUIActive(!1), this.Pst.SetUIActive(!1), this.C4u.SetUIActive(!1), this.g4u.SetUIActive(!1), this.SetTextureByPath(i, this.gKl, void 0, i => {
            i && this.gKl?.SetUIActive(!0)
        })) : (t = h, this.i0o.SetUIActive(!s && !t), this.Pst.SetUIActive(!s), this.C4u.SetUIActive(s && !t), this.g4u.SetUIActive(s), this.SetTextureByPath(i, this.Ust, void 0, i => {
            i && this.Ust?.SetUIActive(!0)
        }), this.p4u = s ? this.g4u : this.Pst, this.Bst = -1))
    }
    SetNum(i) {
        i !== this.wst && (i > this.wst && 0 < this.wst && this.bnt(5), (this.wst = i) <= 1 ? this.Ast.SetText("") : this.Ast.SetText(i.toString()))
    }
    Fst(i) {
        i !== this.Bst && (this.Bst = i, this.p4u?.SetFillAmount(i), this.Hst(i <= FADE_ANIM_PERCENT))
    }
    Hst(i) {
        this.Nst !== i && ((this.Nst = i) ? this.bnt(7) : (this.Gnt(7), this.GetItem(0)?.SetAlpha(1)))
    }
    Vst(i) {
        i ? this.p4u?.SetColor(UE.Color.FromHex(i)) : (this.qst || (this.qst = UE.Color.FromHex("FFFFFF7F")), this.p4u?.SetColor(this.qst))
    }
    yga(i) {
        i !== this.Ega && ((this.Ega = i) ? this.Ust.SetColor(UE.Color.FromHex(i)) : this.Ust.SetColor(ColorUtils_1.ColorUtils.ColorWhile))
    }
    Tick(i) {
        this.bst && (0 < this.bst.Duration && !this.Vgd && this.Fst(this.bst.GetRemainDuration() / this.bst.Duration), this.SetNum(this.bst.StackCount))
    }
    TickHiding(i) {
        return this.Gst > Time_1.Time.Now || (this.Gnt(6), this.SetUiActive(!1), !1)
    }
    Deactivate() {
        this.Gnt(5), this.RootItem?.SetUIItemScale(Vector_1.Vector.OneVector), this.Gnt(6), this.Hst(!1), this.SetUiActive(!1)
    }
    DeactivateWithCloseAnim() {
        this.Gnt(5), this.RootItem?.SetUIItemScale(Vector_1.Vector.OneVector), this.Hst(!1), this.bnt(6), this.Gst = Time_1.Time.Now + CLOSE_ANIM_TIME
    }
    PlayAddBuffAnim() {
        this.bnt(13)
    }
    OnBeforeHide() {
        this.Hst(!1)
    }
    DestroyOverride() {
        return this.RootActor && (this.Ega && this.Ust && (this.Ust.SetColor(ColorUtils_1.ColorUtils.ColorWhile), this.Ega = void 0), BattleUiControl_1.BattleUiControl.Pool.RecycleBuffItem(this.RootActor)), !0
    }
    Est(i) {
        var t = [],
            s = this.GetItem(i).GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
            h = s.Num();
        for (let i = 0; i < h; i++) t.push(s.Get(i));
        this.Hnt || (this.Hnt = new Map), this.Hnt.set(i, t)
    }
    bnt(i) {
        i = this.Hnt?.get(i);
        if (i)
            for (const t of i) t.Play()
    }
    Gnt(i) {
        i = this.Hnt?.get(i);
        if (i)
            for (const t of i) t.Stop()
    }
}
exports.BuffItem = BuffItem;
//# sourceMappingURL=BuffItem.js.map