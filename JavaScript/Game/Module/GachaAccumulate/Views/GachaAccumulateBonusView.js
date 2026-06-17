"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.GachaAccumulateRewardItem = exports.GachaAccumulateBonusViewContent = exports.GachaAccumulateBonusView =
    void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    ItemRewardSelectViewDefine_1 = require("../../Inventory/Views/ItemRewardSelectViewDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class GachaAccumulateBonusView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.zz = void 0, this.Dqp = 0, this.QJu = () => {
            this.CloseMe()
        }, this.Iqp = e => {
            e === this.Dqp && this.zz.RefreshView(e)
        }, this.xpt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.QJu]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = (this.Dqp = e, ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetGachaAccumulatePrefabPath(
                e)),
            t = new GachaAccumulateBonusViewContent,
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e),
            e = (await t.CreateThenShowByPathAsync(e, this.GetItem(0)), (this.zz = t)
                .SetOnClickBackButtonCallBack(this.xpt), UiManager_1.UiManager.GetViewByName("GachaMainView"));
        e && e.AddChildViewById(this.GetViewId())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GachaAccumulateRewardClaimed, this.Iqp)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GachaAccumulateRewardClaimed, this.Iqp)
    }
    async OnPlayingStartSequenceAsync() {
        await this.zz.PlayStartSequence()
    }
    async OnPlayingCloseSequenceAsync() {
        await this.zz.PlayCloseSequence()
    }
    OnBeforeShow() {
        var e = this.OpenParam;
        this.zz.RefreshView(e)
    }
}
exports.GachaAccumulateBonusView = GachaAccumulateBonusView;
class GachaAccumulateBonusViewContent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.rcr = void 0, this.eGe = void 0, this.xqp = () => {}, this.d2t = () =>
            new GachaAccumulateRewardItem, this.xpt = () => {
                this.xqp()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.xpt]
        ]
    }
    OnStart() {
        this.rcr = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.eGe = new GenericLayout_1
            .GenericLayout(this.GetHorizontalLayout(2), this.d2t)
    }
    async PlayStartSequence() {
        var e = new CustomPromise_1.CustomPromise;
        await this.rcr.PlaySequenceAsync("Start", e)
    }
    async PlayCloseSequence() {
        var e = new CustomPromise_1.CustomPromise;
        await this.rcr.PlaySequenceAsync("Close", e)
    }
    SetOnClickBackButtonCallBack(e) {
        this.xqp = e
    }
    RefreshView(e) {
        this.abn(e), this.v4e(e)
    }
    async v4e(t) {
        var i = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(t),
            s = [];
        for (let e = 0; e < i.GroupData.RewardInfos.length; e++) {
            var r = 0 < e ? i.GroupData.RewardInfos[e - 1] : void 0,
                a = i.GroupData.RewardInfos[e],
                n = new GachaAccumulateRewardItemData;
            n.AccumulateId = t, n.Data = a, n.LastData = r, n.IfSpecial = a.GetIfResonantGift(), s.push(n)
        }
        await this.eGe.RefreshByDataAsync(s), this.eGe.BindLateUpdate(() => {
            this.RefreshSlider(), this.eGe.UnBindLateUpdate()
        })
    }
    RefreshSlider() {
        var t = this.eGe.GetDisplayGridNum();
        if (1 < t) {
            var i = this.eGe.GetGrid(1)
                .GetAnchorOffsetX() - this.eGe.GetGrid(0)
                .GetAnchorOffsetX();
            for (let e = 1; e < t; e++) this.eGe.GetLayoutItemByIndex(e)
                .RefreshSpriteWidth(i)
        }
    }
    abn(e) {
        var t = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e)
            .GroupData.RewardInfos,
            t = t[t.length - 1].GachaNum,
            e = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e)
            .CurGachaNum;
        t <= e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "GachaAccumulateAllFinishProgressText") :
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "GachaAccumulateProgressText", e, t)
    }
}
exports.GachaAccumulateBonusViewContent = GachaAccumulateBonusViewContent;
class GachaAccumulateRewardItemData {
    constructor() {
        this.AccumulateId = 0, this.Data = void 0, this.IfSpecial = !1, this.LastData = void 0
    }
}
class GachaAccumulateRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.U2i = void 0, this.nqe = () => {
            if (1 === this.Pe.Data.Status)
                if (this.Pe.IfSpecial) {
                    const i = new ItemRewardSelectViewDefine_1.ItemRewardSelectViewOpenParam;
                    var e = this.Pe.Data.GetRewardItemList()[0].ConfigId,
                        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e)
                        .Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenGift) ?? 0;
                    i.GiftPackageId = e, i.AccumulateSourceId = this.Pe.AccumulateId;
                    i.OnSelectItemCallBack = (e, t) => {
                        ControllerHolder_1.ControllerHolder.GachaAccumulateController
                            .ClaimAccumulateRewardAsync(this.Pe.AccumulateId, [this.Pe.Data.Id], [t])
                    }, UiManager_1.UiManager.CloseView("GachaAccumulateBonusView", () => {
                        UiManager_1.UiManager.OpenView("ItemRewardSelectView", i)
                    })
                } else {
                    var t = [];
                    for (const s of ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(this
                                .Pe.AccumulateId)
                            .GroupData.RewardInfos) 1 !== s.Status || s.GetIfResonantGift() || t.push(s.Id);
                    ControllerHolder_1.ControllerHolder.GachaAccumulateController
                        .ClaimAccumulateRewardAsync(this.Pe.AccumulateId, t, [])
                }
            else ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.Pe.Data
                .GetRewardItemList()[0].ConfigId)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UISprite],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    OnStart() {
        this.U2i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.U2i.Initialize(this.GetItem(5)
            .GetOwner()), this.U2i.SetAllowClickBack(!1)
    }
    RefreshSpriteWidth(e) {
        this.GetSprite(11)
            .SetWidth(e)
    }
    Refresh(e, t, i) {
        this.Pe = e, this.rQp(e), this.e6e(e), this.Bqp(e), this.Qbe(e), this.kqp(e), this.sbi(e), this.BNe(e),
            this.qqp(e)
    }
    qqp(e) {
        var t = this.GetSprite(11),
            i = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e.AccumulateId)
            .CurGachaNum,
            s = e.Data?.GachaNum ?? 0;
        s <= i ? t.fillAmount = 1 : (e = e.LastData?.GachaNum ?? 0, t.fillAmount = (t = (i - e) / (s - e)) < 0 ?
            0 : 1 < t ? 1 : t)
    }
    Qbe(e) {
        this.GetText(6)
            .SetText(e.Data.GachaNum.toString())
    }
    sbi(e) {
        e = e.Data.GetRewardItemList()[0], e = [{
            ItemId: e.ConfigId,
            IncId: 0
        }, e.Count];
        this.U2i.Refresh(e)
    }
    kqp(e) {
        var t = this.GetItem(7),
            i = this.GetItem(8),
            e = 2 === e.Data.Status || 1 === e.Data.Status;
        t.SetUIActive(!e), i.SetUIActive(e)
    }
    rQp(e) {
        var t = 2 === e.Data.Status || 1 === e.Data.Status;
        this.GetItem(3)
            .SetUIActive(!1), this.GetItem(4)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(!1), (e.IfSpecial ? t ? this.GetItem(3) : this.GetItem(4) : t ? this.GetItem(1) : this
                .GetItem(2))
            .SetUIActive(!0)
    }
    e6e(e) {
        var t = 2 === e.Data.Status;
        this.GetItem(14)
            .SetUIActive(!1), this.GetItem(13)
            .SetUIActive(!1), (e.IfSpecial ? this.GetItem(14) : this.GetItem(13))
            .SetUIActive(t)
    }
    Bqp(e) {
        this.GetItem(9)
            .SetUIActive(e.IfSpecial)
    }
    BNe(e) {
        this.GetItem(10)
            .SetUIActive(1 === e.Data.Status)
    }
}
exports.GachaAccumulateRewardItem = GachaAccumulateRewardItem;
//# sourceMappingURL=GachaAccumulateBonusView.js.map
