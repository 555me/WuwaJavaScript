"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorBrochureDetailView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    BlackScreenController_1 = require("../../../../BlackScreen/BlackScreenController"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    HelpController_1 = require("../../../../Help/HelpController"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    SpringManorController_1 = require("../SpringManorController"),
    SpringManorBrochureDetailPointItem_1 = require("./Item/SpringManorBrochureDetailPointItem");
class SpringManorBrochureDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.NGt = void 0, this.zyg = void 0, this.vef = !1, this.Jyg =
            0, this.Zyg = [], this.LOe = 0, this.zJg = !1, this.$pt = void 0, this.AIf = (e, t) => {
                "Sequence_Switch_Left" !== t && "Sequence_Switch_Right" !== t || (this.zyg?.SelectGridProxy(this
                    .Jyg), this.eSg())
            }, this.Fyg = () => {
                this.eSg()
            }, this.W2e = () => {
                var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return e.ShowReceivedCallBack = () => this.vef, e
            }, this.Lot = () => {
                return new SpringManorBrochureDetailPointItem_1.SpringManorBrochureDetailPointItem
            }, this.D3e = () => {
                var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe)
                    .GetHelpId();
                HelpController_1.HelpController.OpenHelpById(e)
            }, this.YDo = () => {
                var e = this.tSg,
                    t = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetBookItemDataById(e);
                t && t.aug === Protocol_1.Aki.Protocol.aug.Proto_BookItemUnlock && SpringManorController_1
                    .SpringManorController.RequestBrochureReward(this.LOe, 2, e)
            }, this.iSg = () => {
                this.Jyg <= 0 || (this.$pt.PlayLevelSequenceByName("Switch_Left", !1), this.Jyg--, this.rSg())
            }, this.oSg = () => {
                this.Jyg >= this.Zyg.length - 1 || (this.$pt.PlayLevelSequenceByName("Switch_Right", !1), this
                    .Jyg++, this.rSg())
            }, this.r3d = () => {
                var e = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBookItemById(this.tSg);
                e && 0 < e.TeleportEntityId && this.w4g(this.tSg)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIButtonComponent],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [12, this.oSg],
            [13, this.iSg],
            [11, this.r3d],
            [14, this.YDo]
        ]
    }
    OnStart() {
        this.RootActor?.OnSequencePlayEvent.Bind(this.AIf), this.$pt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this
                .GetItem(0)), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.NGt = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9), this.W2e);
        var e = this.GetHorizontalLayout(5);
        this.zyg = new GenericLayout_1.GenericLayout(e, this.Lot)
    }
    OnBeforeShow() {
        var e = this.OpenParam,
            e = (this.LOe = e?.ActivityId ?? 0, this.Jyg = e?.StartIndex ?? 0, this.zJg = e?.IsHideReward ?? !1,
                ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe));
        this.lqe?.SetTitle(e?.GetTitle()), this.lqe?.SetHelpCallBack(this.D3e), this.nSg(), this.eSg(), this
            .rSg()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBrochureBookItemStateUpdate, this.Fyg)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBrochureBookItemStateUpdate, this.Fyg)
    }
    get tSg() {
        var e = this.Jyg;
        return e < 0 || e >= this.Zyg.length ? 0 : this.Zyg[e]
    }
    nSg() {
        this.Zyg.length = 0;
        var e = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(this
            .LOe, 2);
        if (e) {
            for (const t of e.BookItemIds) ConfigManager_1.ConfigManager.SpringManorConfig
                ?.GetSpringManorBookItemById(t) && this.Zyg.push(t);
            this.zyg?.RefreshByData(e.BookItemIds, () => {
                this.zyg?.SelectGridProxy(this.Jyg)
            })
        }
    }
    eSg() {
        var e = this.tSg,
            e = (this.Qyg(e), ConfigManager_1.ConfigManager.SpringManorConfig
                ?.GetSpringManorBrochureByActivityAndType(this.LOe, 2));
        e && this.zyg?.RefreshByData(e.BookItemIds, () => {
            this.zyg?.SelectGridProxy(this.Jyg)
        })
    }
    Qyg(t) {
        var i = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBookItemById(t);
        if (i) {
            let e = Protocol_1.Aki.Protocol.aug.Proto_BookItemRewarded;
            if (!this.zJg) {
                t = ModelManager_1.ModelManager.SpringManorModel.ActivityData?.GetBookItemDataById(t);
                if (!t) return;
                e = t.aug
            }
            var t = e === Protocol_1.Aki.Protocol.aug.Proto_BookItemLock,
                r = e === Protocol_1.Aki.Protocol.aug.Proto_BookItemRewarded,
                s = e === Protocol_1.Aki.Protocol.aug.Proto_BookItemUnlock,
                n = (this.GetItem(2)
                    ?.SetUIActive(t), t ? (this.SetTextureByPath(i.ScreenIconPath, this.GetTexture(1)), this
                        .GetText(3)
                        ?.ShowTextNew(i.GuideText), n = StringUtils_1.StringUtils.IsBlank(i.DescriptionTitle) ?
                        i.GuideTitle : i.DescriptionTitle, this.GetText(4)
                        ?.ShowTextNew(n)) : (this.GetText(3)
                        ?.ShowTextNew(i.DescriptionText), this.SetTextureByPath(i.ScreenIconDonePath, this
                            .GetTexture(1)), this.GetText(4)
                        ?.ShowTextNew(i.DescriptionTitle)), ConfigManager_1.ConfigManager.SpringManorConfig
                    ?.GetRewardItem(i.DroptId));
            this.SetRewardItems(n, r), this.GetButton(11)
                ?.RootUIComp.SetUIActive(t), this.GetButton(14)
                ?.RootUIComp.SetUIActive(s), this.GetItem(15)
                ?.SetUIActive(r)
        }
    }
    SetRewardItems(e, t) {
        this.vef = t;
        t = !this.zJg && !!(e && 0 < e.length);
        this.NGt?.SetActive(t), t && this.NGt?.RefreshByData(e), this.GetItem(7)
            ?.SetUIActive(t)
    }
    rSg() {
        var e = this.Jyg;
        (this.GetButton(12)
            ?.RootUIComp)
        ?.SetUIActive(e < this.Zyg.length - 1), (this.GetButton(13)
                ?.RootUIComp)
            ?.SetUIActive(0 < e)
    }
    async w4g(e) {
        await BlackScreenController_1.BlackScreenController.AddBlackScreenAsync("None",
                "SpringManorBrochureDetailView"), await ModelManager_1.ModelManager.SpringManorModel
            ?.TeleportPlayerToEntity(e), BlackScreenController_1.BlackScreenController.RemoveBlackScreen(
                "Close", "SpringManorBrochureDetailView"), UiManager_1.UiManager.ResetToBattleView()
    }
}
exports.SpringManorBrochureDetailView = SpringManorBrochureDetailView;
//# sourceMappingURL=SpringManorBrochureDetailView.js.map
