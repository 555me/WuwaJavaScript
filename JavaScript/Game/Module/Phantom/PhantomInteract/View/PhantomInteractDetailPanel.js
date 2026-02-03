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
        super(), this.nQf = t, this.YSf = void 0, this.QDf = void 0, this.Ami = 0, this.sQf = void 0, this.Czf = void 0, this.Hea = void 0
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
            i = (this.nQf ? (e = (i = new PhantomInteractDetailSpecialContent_1.PhantomInteractDetailSpecialContent).CreateByResourceIdAsync("UiItem_VisionEditTipSpecial", this.GetItem(2)), this.sQf = i, t.push(e)) : (e = (i = new PhantomInteractDetailNormalContent_1.PhantomInteractDetailNormalContent).CreateByResourceIdAsync("UiItem_VisionEditTipNor", this.GetItem(2)), this.sQf = i, t.push(e)), this.YSf = new PhantomInteractListItem_1.PhantomInteractListItem, this.YSf.CreateByActorAsync(this.GetItem(0).GetOwner())),
            e = (t.push(i), this.QDf = new GetWayPanel, this.QDf.CreateByActorAsync(this.GetItem(3).GetOwner())),
            i = (t.push(e), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.Czf = new ActivePanel, this.Czf.CreateByActorAsync(this.GetItem(4).GetOwner()));
        t.push(i), await Promise.all(t), this.YSf.SetUiActive(!0), this.YSf.DisableToggle(), this.QDf?.SetUiActive(!1), this.sQf?.SetUiActive(!0), this.GetItem(4)?.SetUIActive(!1), this.Czf.SetText("PhantomDisplay_AreaNotSupported")
    }
    async Refresh(t) {
        var i = {
                ItemIndex: 0,
                MonsterId: t.MonsterId
            },
            e = this.GetText(1);
        if (LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.Name), await this.YSf.Refresh(i, !1, !1), this.sQf?.Refresh(t), this.GetItem(4)?.SetUIActive(t.IsSpecial && !t.IsInArea), this.QDf?.SetUiActive(t.NeedGetWay), t.NeedGetWay && this.Ami !== t.GetWayItemData?.Id) {
            this.Ami = t.GetWayItemData?.Id ?? 0;
            const s = t.GetWayItemData;
            this.QDf?.SetButtonFunction(() => {
                s?.Function?.()
            }), this.QDf?.SetText(s?.Text ?? "")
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
        this.aQf = void 0, this.hQf = void 0, this.V1i = 0, this.xig = !1
    }
    async CreateWithParent(t) {
        this.aQf = new PhantomInteractDetailPanel(!0), this.hQf = new PhantomInteractDetailPanel(!1), await Promise.all([this.aQf.CreateByResourceIdAsync("UiItem_VisionEditTip", t), this.hQf.CreateByResourceIdAsync("UiItem_VisionEditTip", t)])
    }
    RefreshDetailPanel(t, i) {
        t ? i && this.lQf(i) : (this.aQf?.SetUiActive(!1), this.hQf?.SetUiActive(!1), this.V1i = 0)
    }
    async lQf(t) {
        var i = t.IsSpecial,
            e = i ? this.aQf : this.hQf;
        this.aQf?.SetUiActive(!1), this.hQf?.SetUiActive(!1), this.xig = i, this.V1i !== t.MonsterId ? (this.V1i = t.MonsterId, e?.PlaySwitchAnimation(), await e?.Refresh(t)) : e?.Refresh(t), this.aQf?.SetUiActive(this.xig), this.hQf?.SetUiActive(!this.xig)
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