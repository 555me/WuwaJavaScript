"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractDetailPanelGroup = exports.PhantomInteractDetailPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    PhantomInteractDetailNormalContent_1 = require("./PhantomInteractDetailNormalContent"),
    PhantomInteractDetailSpecialContent_1 = require("./PhantomInteractDetailSpecialContent"),
    PhantomInteractListItem_1 = require("./PhantomInteractListItem");
class PhantomInteractDetailPanel extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.T5f = t, this._gf = void 0, this.Ewf = void 0, this.Ami = 0, this.b5f = void 0, this.o6f = void 0, this.Hea = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [],
            i = (this.T5f ? (e = (i = new PhantomInteractDetailSpecialContent_1.PhantomInteractDetailSpecialContent).CreateByResourceIdAsync("UiItem_VisionEditTipSpecial", this.GetItem(2)), this.b5f = i, t.push(e)) : (e = (i = new PhantomInteractDetailNormalContent_1.PhantomInteractDetailNormalContent).CreateByResourceIdAsync("UiItem_VisionEditTipNor", this.GetItem(2)), this.b5f = i, t.push(e)), this._gf = new PhantomInteractListItem_1.PhantomInteractListItem, this._gf.CreateByActorAsync(this.GetItem(0).GetOwner())),
            e = (t.push(i), this.Ewf = new GetWayPanel, this.Ewf.CreateByActorAsync(this.GetItem(3).GetOwner())),
            i = (t.push(e), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.o6f = new ActivePanel, this.o6f.CreateByActorAsync(this.GetItem(4).GetOwner()));
        t.push(i), await Promise.all(t), this._gf.SetUiActive(!0), this._gf.DisableToggle(), this.Ewf?.SetUiActive(!1), this.b5f?.SetUiActive(!0), this.GetItem(4)?.SetUIActive(!1), this.o6f.SetText("PhantomDisplay_AreaNotSupported")
    }
    async Refresh(t) {
        var i = {
                ItemIndex: 0,
                MonsterId: t.MonsterId
            },
            e = this.GetText(1);
        if (LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.Name), await this._gf.Refresh(i, !1, !1), this.b5f?.Refresh(t), this.GetItem(4)?.SetUIActive(t.IsSpecial && !t.IsInArea), this.Ewf?.SetUiActive(t.NeedGetWay), t.NeedGetWay && this.Ami !== t.GetWayItemData?.Id) {
            this.Ami = t.GetWayItemData?.Id ?? 0;
            const s = t.GetWayItemData;
            this.Ewf?.SetButtonFunction(() => {
                s?.Function?.()
            }), this.Ewf?.SetText(s?.Text ?? "")
        }
    }
    PlaySwitchAnimation() {
        this.Hea?.StopCurrentSequence(!1, !0), this.Hea?.PlayLevelSequenceByName("Switch")
    }
}
exports.PhantomInteractDetailPanel = PhantomInteractDetailPanel;
class GetWayPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Gke = void 0, this.Lxt = () => {
            this.Gke && this.Gke()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Lxt]
        ]
    }
    SetButtonFunction(t) {
        this.Gke = t
    }
    SetText(t) {
        var i = this.GetText(2);
        LguiUtil_1.LguiUtil.SetLocalTextNew(i, t)
    }
}
class PhantomInteractDetailPanelGroup {
    constructor() {
        this.R5f = void 0, this.L5f = void 0, this.V1i = 0, this.Cjf = !1
    }
    async CreateWithParent(t) {
        this.R5f = new PhantomInteractDetailPanel(!0), this.L5f = new PhantomInteractDetailPanel(!1), await Promise.all([this.R5f.CreateByResourceIdAsync("UiItem_VisionEditTip", t), this.L5f.CreateByResourceIdAsync("UiItem_VisionEditTip", t)])
    }
    RefreshDetailPanel(t, i) {
        t ? i && this.w5f(i) : (this.R5f?.SetUiActive(!1), this.L5f?.SetUiActive(!1), this.V1i = 0)
    }
    async w5f(t) {
        var i = t.IsSpecial,
            e = i ? this.R5f : this.L5f;
        this.R5f?.SetUiActive(!1), this.L5f?.SetUiActive(!1), this.Cjf = i, this.V1i !== t.MonsterId ? (this.V1i = t.MonsterId, e?.PlaySwitchAnimation(), await e?.Refresh(t)) : e?.Refresh(t), this.R5f?.SetUiActive(this.Cjf), this.L5f?.SetUiActive(!this.Cjf)
    }
}
exports.PhantomInteractDetailPanelGroup = PhantomInteractDetailPanelGroup;
class ActivePanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText]
        ]
    }
    SetText(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t)
    }
}
//# sourceMappingURL=PhantomInteractDetailPanel.js.map