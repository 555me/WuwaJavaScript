"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteSelectOptionPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CommonQteSelectOptionContext_1 = require("../CommonQte/CommonQteSelectOptionContext"),
    CommonQteItemBase_1 = require("./CommonQteItemBase"),
    CommonQteSelectOptionItem_1 = require("./CommonQteSelectOptionItem"),
    MAX_OPTION_NUM = 4,
    OPTION_ITEM_OFFSET = 112;
class CommonQteSelectOptionPanel extends CommonQteItemBase_1.CommonQteItemBase {
    constructor() {
        super(...arguments), this.pQc = 0, this.vQc = [], this.SQc = [], this.Tyr = void 0, this.MQc = void 0,
            this.lqt = () => {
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
        var t = ModelManager_1.ModelManager.CommonQteModel?.GetCommonQteConfig(this.pQc)
            ?.BaseConfig.SelectOptionConfig;
        if (t) {
            var i = [],
                o = t.UIConfigList,
                n = Math.min(MAX_OPTION_NUM, o.Num());
            let e = void 0,
                s = void 0;
            Info_1.Info.IsInTouch() ? e = [this.GetItem(0), this.GetItem(1), this.GetItem(2), this.GetItem(3)] :
                (e = [this.GetItem(0), this.GetItem(1), this.GetItem(2), this.GetItem(3)], s = [this.GetItem(6),
                    this.GetItem(7), this.GetItem(8), this.GetItem(9)
                ]);
            for (let t = 0; t < n; t++) {
                var h = o.Get(t),
                    r = e[t],
                    m = new CommonQteSelectOptionItem_1.CommonQteSelectOptionItem;
                m.Init(t, h, this), this.vQc.push(m), i.push(m.CreateByActorAsync(r.GetOwner())), s && (m = s[
                    t], (r = new CommonQteSelectOptionItem_1.CommonQteSelectOptionItem)
                    .Init(t, h, this), this.SQc.push(r), i.push(r.CreateByActorAsync(m.GetOwner())))
            }
            for (let t = n; t < e.length; t++) e[t]?.SetUIActive(!1);
            if (s)
                for (let t = n; t < s.length; t++) s[t]?.SetUIActive(!1);
            await Promise.all(i)
        }
    }
    OnStart() {
        super.OnStart(), Info_1.Info.IsInTouch() ? (this.Tyr = this.GetSlider(5), this.GetItem(4)
                ?.SetUIActive(!1)) : (this.Tyr = this.GetSlider(11), this.MQc = this.GetSlider(13), this
                .GetItem(10)
                ?.SetUIActive(!1), this.GetItem(12)
                ?.SetUIActive(!1), this.SetAttachRootItem(this.GetItem(16))), this.IQc(), this
            .RefreshOnInputControllerChange(), this.SetUiActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.InputControllerChange, this.lqt)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .InputControllerChange, this.lqt);
        for (const t of this.vQc) t.Destroy();
        this.vQc.length = 0;
        for (const e of this.SQc) e.Destroy();
        this.SQc.length = 0
    }
    RefreshOnInputControllerChange() {
        var t;
        0 !== this.SQc.length && (t = Info_1.Info.IsInGamepad(), this.GetItem(4)
            ?.SetUIActive(!t), this.GetItem(14)
            ?.SetUIActive(!t), this.GetItem(5)
            ?.SetUIActive(t), this.GetItem(15)
            ?.SetUIActive(t), this.CommonQteContext?.IsPermanent ?? !0 ? (this.GetItem(10)
                ?.SetUIActive(!1), this.GetItem(12)
                ?.SetUIActive(!1)) : (this.GetItem(10)
                ?.SetUIActive(!t), this.GetItem(12)
                ?.SetUIActive(t)))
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
                this.vQc[1].SetAnchorOffsetX(OPTION_ITEM_OFFSET), this.vQc[2].SetAnchorOffsetX(
                    OPTION_ITEM_OFFSET)
        }
    }
    IsContextMatched(t) {
        return t instanceof CommonQteSelectOptionContext_1.CommonQteSelectOptionContext
    }
    SetQteContext(t) {
        if (t instanceof CommonQteSelectOptionContext_1.CommonQteSelectOptionContext) {
            this.QteHandle = t.HandleId, (this.CommonQteContext = t)
                .IsPermanent || (Info_1.Info.IsInTouch() ? this.GetItem(4) : (this.GetItem(10)
                    ?.SetUIActive(!0), this.GetItem(12)))
                ?.SetUIActive(!0), t.IsAttachToActor() && (Info_1.Info.IsInTouch() ? this.GetItem(6) : (this
                    .GetItem(14)
                    ?.SetAnchorOffset(Vector2D_1.Vector2D.ZeroVector), this.GetItem(15)))
                ?.SetAnchorOffset(Vector2D_1.Vector2D.ZeroVector);
            for (const e of this.vQc) e.SetQteContext(t);
            for (const s of this.SQc) s.SetQteContext(t);
            this.SetQteActive(t), this.PlayQteStart()
        }
    }
    OnPlayQteStart() {
        this.IsQteStart = !0, this.IsQteInteractive = !0, this.SetUiActive(!0);
        for (const t of this.vQc) t.PlayQteStart();
        for (const e of this.SQc) e.PlayQteStart()
    }
    OnHandleQteEnd() {
        for (const t of [...this.vQc]) t.PlayQteEnd();
        for (const e of [...this.SQc]) e.PlayQteEnd()
    }
    OnOptionItemPlayEnded(t) {
        const e = this.vQc.indexOf(t);
        if (-1 !== e) this.vQc.splice(e, 1);
        else if (0 < this.SQc.length) {
            const e = this.SQc.indexOf(t); - 1 !== e && this.SQc.splice(e, 1)
        }
        0 === this.vQc.length && 0 === this.SQc.length && this.Destroy()
    }
    OnTickQteItem(t) {
        var e;
        this.CommonQteContext.IsPermanent || (e = this.CommonQteContext?.GetRemainingTimeProgress() ?? 1, this
            .Tyr?.SetValue(e), this.MQc?.SetValue(e))
    }
    IsUseBaseAction() {
        return !1
    }
}
exports.CommonQteSelectOptionPanel = CommonQteSelectOptionPanel;
//# sourceMappingURL=CommonQteSelectOptionPanel.js.map
