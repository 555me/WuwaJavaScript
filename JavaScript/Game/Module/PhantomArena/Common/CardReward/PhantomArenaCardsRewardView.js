"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RewardGridCardItem = exports.PhantomArenaCardsRewardView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    PhantomArenaController_1 = require("../../PhantomArenaController"),
    CommonGridCardItem_1 = require("../CardItem/Item/CommonGridCardItem"),
    MAX_CARD_NUM = 5;
class PhantomArenaCardsRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.eVi = void 0, this.kau = void 0, this.Vnu = void 0, this.kRu = [], this
            .nYm = !1, this.Y5i = () => {
                var e = new RewardGridCardItem;
                return e.IsNewPhantomArenaActivity = this.nYm, e
            }, this.C0u = e => {
                "CardChange" === e && this.RefreshCardList()
            }, this.dV1 = () => {
                0 < this.kRu.length ? this.PlaySequence("Switch", void 0, !0) : this.CloseMe(this.Vnu)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIHorizontalLayout]
        ], this.BtnBindInfo = [
            [1, this.dV1]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = (this.Vnu = e.CallbackOnClose, this.kRu = e.CardIdList, ConfigManager_1.ConfigManager
                .PhantomArenaConfig.GetPhantomBattleCardConfig(this.kRu[0])
                .ActivityId);
        this.nYm = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(e), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(0), "PhantomBattle_1089"), this.kau = new GenericLayout_1
            .GenericLayout(this.GetHorizontalLayout(4), this.Y5i), this.eVi = new RewardGridCardItem, this.eVi
            .IsNewPhantomArenaActivity = this.nYm, await this.eVi.CreateByActorAsync(this.GetItem(2)
                .GetOwner()), await this.RefreshCardList()
    }
    async RefreshCardList() {
        var e = this.kRu.splice(0, MAX_CARD_NUM),
            e = ModelManager_1.ModelManager.PhantomArenaModel.GetCollectCardDataListByIdList(e);
        this.kau?.GetRootUiItem()
            ?.SetUIActive(1 < e.length), this.GetItem(3)
            .SetUIActive(1 === e.length), this.eVi.SetActive(1 === e.length), 1 === e.length ? this.eVi.Refresh(
                e[0]) : 1 < e.length && await this.kau.RefreshByDataAsync(e)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.C0u)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.C0u)
    }
    GetExtraResourceId(e) {
        return e?.IsNewPhantomArenaActivity ? "UiView_CardUnlockNew" : "UiView_CardUnlock"
    }
}
exports.PhantomArenaCardsRewardView = PhantomArenaCardsRewardView;
class RewardGridCardItem extends CommonGridCardItem_1.CommonGridCardItem {
    constructor() {
        super(...arguments), this.Data = void 0, this.IsNewPhantomArenaActivity = !1, this.GFo = () => {
            PhantomArenaController_1.PhantomArenaController.OpenDeckBuilderCardInfoViewWithoutOutlookTab(
                this.Data.CardId)
        }, this.Bpt = () => !1
    }
    OnRegisterCardComponent() {
        this.IsNewPhantomArenaActivity ? this.ComponentsRegisterInfoByItem = [
            [1, this.GetRootItem()]
        ] : this.ComponentsRegisterInfoByItem = [
            [0, this.GetRootItem()]
        ], this.ComponentsRegisterInfoByResourceId = [
            [9, "UiItem_SoundRemnantItem512Spine", this.GetSpineRootItem()]
        ]
    }
    Refresh(e) {
        var t = {
                CardId: (this.Data = e)
                    .CardId,
                Attack: e.Attack,
                Life: e.Life,
                Element: e.Element,
                CardFaceTexturePath: e.CardFaceTexturePath,
                ShowCardFaceTexture: 0 === e.CardFaceType,
                Cost: e.Cost,
                OnPointerUp: this.GFo,
                CanToggleExecuteChange: this.Bpt,
                OutlookUnlocked: e.OutlookUnlocked
            },
            i = this.IsNewPhantomArenaActivity ? 1 : 0,
            i = (this.GetComponent(i)
                ?.Refresh(t), {
                    CardSpineData: e.CardSpineData,
                    ShowSpine: 1 === e.CardFaceType
                });
        this.GetComponent(9)
            ?.Refresh(i)
    }
    GetKey(e, t) {
        return e.CardId
    }
}
exports.RewardGridCardItem = RewardGridCardItem;
//# sourceMappingURL=PhantomArenaCardsRewardView.js.map
