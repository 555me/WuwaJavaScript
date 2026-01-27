"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteSelectOptionPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CommonQteSelectOptionContext_1 = require("../CommonQte/CommonQteSelectOptionContext"),
    CommonQteItemBase_1 = require("./CommonQteItemBase"),
    CommonQteSelectOptionItem_1 = require("./CommonQteSelectOptionItem"),
    MAX_OPTION_NUM = 4,
    OPTION_ITEM_OFFSET = 112;
class CommonQteSelectOptionPanel extends CommonQteItemBase_1.CommonQteItemBase {
    constructor() {
        super(...arguments), this.pQc = 0, this.iIl = -1, this.fS1 = void 0, this.vQc = [], this.SQc = [], this.Tyr = void 0, this.MQc = void 0, this.lqt = () => {
            this.RefreshOnInputControllerChange()
        }
    }
    OnRegisterComponent() {
        Info_1.Info.IsInTouch() ? this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UISliderComponent],
            [6, UE.UIItem]
        ] : this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UISliderComponent],
            [12, UE.UIItem],
            [13, UE.UISliderComponent],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem]
        ]
    }
    SetPreloadQte(t) {
        this.pQc = t
    }
    async OnBeforeStartAsync() {
        var t = ModelManager_1.ModelManager.CommonQteModel?.GetCommonQteConfig(this.pQc)?.BaseConfig.SelectOptionConfig;
        if (t) {
            var s = [],
                o = t.UIConfigList,
                h = Math.min(MAX_OPTION_NUM, o.Num());
            let e = void 0,
                i = void 0;
            Info_1.Info.IsInTouch() ? e = [this.GetItem(0), this.GetItem(1), this.GetItem(2), this.GetItem(3)] : (e = [this.GetItem(0), this.GetItem(1), this.GetItem(2), this.GetItem(3)], i = [this.GetItem(6), this.GetItem(7), this.GetItem(8), this.GetItem(9)]);
            for (let t = 0; t < h; t++) {
                var n = o.Get(t),
                    r = e[t],
                    m = new CommonQteSelectOptionItem_1.CommonQteSelectOptionItem;
                m.Init(t, n, this), this.vQc.push(m), s.push(m.CreateByActorAsync(r.GetOwner())), i && (m = i[t], (r = new CommonQteSelectOptionItem_1.CommonQteSelectOptionItem).Init(t, n, this), this.SQc.push(r), s.push(r.CreateByActorAsync(m.GetOwner())))
            }
            for (let t = h; t < e.length; t++) e[t]?.SetUIActive(!1);
            if (i)
                for (let t = h; t < i.length; t++) i[t]?.SetUIActive(!1);
            await Promise.all(s)
        }
    }
    OnStart() {
        super.OnStart(), Info_1.Info.IsInTouch() ? (this.Tyr = this.GetSlider(5), this.GetItem(4)?.SetUIActive(!1)) : (this.Tyr = this.GetSlider(11), this.MQc = this.GetSlider(13), this.GetItem(10)?.SetUIActive(!1), this.GetItem(12)?.SetUIActive(!1), this.SetAttachRootItem(this.GetItem(16))), this.IQc(), this.RefreshOnInputControllerChange(), this.SetUiActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt), !this.IsQteEnd && this.fS1?.IsActive() && ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.fS1.HandleId);
        for (const t of this.vQc) t.Destroy();
        this.vQc.length = 0;
        for (const e of this.SQc) e.Destroy();
        this.SQc.length = 0, this.fS1 = void 0, this.iIl = -1
    }
    RefreshOnInputControllerChange() {
        var t;
        0 !== this.SQc.length && (t = Info_1.Info.IsInGamepad(), this.GetItem(4)?.SetUIActive(!t), this.GetItem(14)?.SetUIActive(!t), this.GetItem(5)?.SetUIActive(t), this.GetItem(15)?.SetUIActive(t), this.fS1?.IsPermanent ?? !0 ? (this.GetItem(10)?.SetUIActive(!1), this.GetItem(12)?.SetUIActive(!1)) : (this.GetItem(10)?.SetUIActive(!t), this.GetItem(12)?.SetUIActive(t)))
    }
    IQc() {
        switch (this.vQc.length) {
            case 2:
                this.vQc[0].SetAnchorOffsetX(OPTION_ITEM_OFFSET);
                break;
            case 3:
                this.vQc[1].SetAnchorOffsetX(OPTION_ITEM_OFFSET);
                break;
            case 4:
                this.vQc[1].SetAnchorOffsetX(OPTION_ITEM_OFFSET), this.vQc[2].SetAnchorOffsetX(OPTION_ITEM_OFFSET)
        }
    }
    SetQteContext(t) {
        if (t instanceof CommonQteSelectOptionContext_1.CommonQteSelectOptionContext) {
            this.iIl = t.HandleId, (this.fS1 = t).IsPermanent || (Info_1.Info.IsInTouch() ? this.GetItem(4) : (this.GetItem(10)?.SetUIActive(!0), this.GetItem(12)))?.SetUIActive(!0), t.IsAttachToActor() && (Info_1.Info.IsInTouch() ? this.GetItem(6) : (this.GetItem(14)?.SetAnchorOffset(Vector2D_1.Vector2D.ZeroVector), this.GetItem(15)))?.SetAnchorOffset(Vector2D_1.Vector2D.ZeroVector);
            for (const e of this.vQc) e.SetQteContext(t);
            for (const i of this.SQc) i.SetQteContext(t);
            this.SetQteActive(t)
        }
    }
    PlayQteStart() {
        if (this.IsQteActive && !this.IsQteEnd && !this.IsQtePause && this.fS1) {
            this.IsQteStart = !0, this.IsQtePlayStart = !0, this.IsQteInteractive = !0, this.SetUiActive(!0);
            for (const t of this.vQc) t.PlayQteStart();
            for (const e of this.SQc) e.PlayQteStart();
            ControllerHolder_1.ControllerHolder.CommonQteController.SetExpiredTimer(this.fS1)
        }
    }
    RefreshOnBattleUiVisibleChanged() {
        var t;
        this.IsAttaching || 0 === this.fS1?.Source && (t = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(20), this.SetActive(t))
    }
    CommonQteEnd(t) {
        this.iIl === t && this.HandleQteEnd()
    }
    HandleQteEnd() {
        if (!this.IsQteEnd) {
            this.IsQteEnd = !0, this.ClearTickTimer();
            for (const t of [...this.vQc]) t.PlayQteEnd();
            for (const e of [...this.SQc]) e.PlayQteEnd()
        }
    }
    OnOptionItemPlayEnded(t) {
        const e = this.vQc.indexOf(t);
        if (-1 !== e) this.vQc.splice(e, 1);
        else if (0 < this.SQc.length) {
            const e = this.SQc.indexOf(t); - 1 !== e && this.SQc.splice(e, 1)
        }
        0 === this.vQc.length && 0 === this.SQc.length && this.Destroy()
    }
    OnQtePause() {
        this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.PauseQte(this.fS1.HandleId)
    }
    OnQteResume() {
        this.IsQtePlayStart || this.PlayQteStart(), this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.ResumeQte(this.fS1.HandleId)
    }
    OnTick(t) {
        this.RootItem?.IsValid() ? !this.IsQteStart || this.IsQteEnd || this.IsQtePause || (!this.fS1 || this.fS1.IsInvalid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面Context已无效, 强制关闭界面", ["State", this.fS1?.State]), this.HandleQteEnd()) : (this.fS1.UpdateTime(t), this.fS1.IsPermanent || (t = this.fS1?.GetRemainingTimeProgress() ?? 1, this.Tyr?.SetValue(t), this.MQc?.SetValue(t)))) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Item已销毁, 强制停止Qte"), this.HandleQteEnd())
    }
}
exports.CommonQteSelectOptionPanel = CommonQteSelectOptionPanel;
//# sourceMappingURL=CommonQteSelectOptionPanel.js.map