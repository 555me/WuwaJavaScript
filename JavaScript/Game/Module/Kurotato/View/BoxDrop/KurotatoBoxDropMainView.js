"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoBoxDropMainView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    KurotatoCardInfoItem_1 = require("../AttrSelect/KurotatoCardInfoItem"),
    KurotatoCommonPopupPanel_1 = require("../AttrSelect/KurotatoCommonPopupPanel");
class KurotatoBoxDropMainView extends UiViewBase_1.UiViewBase { constructor() { super(...arguments), this.OcC =
            new KurotatoCommonPopupPanel_1.KurotatoCommonPopupPanel, this.eVi = new KurotatoCardInfoItem_1
            .KurotatoCardInfoItem, this.ldC = new ButtonItem_1.ButtonItem, this._dC = new ButtonItem_1
            .ButtonItem, this.udC = () => { this.jcC(), this.e_0() }, this.cdC = () => { this.ddC() }, this
            .mdC = () => { this.fdC() }, this.Rhv = (e, t) => { e ? this.OcC.ShowAttrPreview(t) : this.OcC
                    .ClearAttrPreview() } } OnRegisterComponent() { this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent]
        ] } OnAddEventListener() { EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .KurotatoOnChestRewardDataChanged, this.udC) } OnRemoveEventListener() { EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.KurotatoOnChestRewardDataChanged, this
            .udC) } async OnBeforeStartAsync() { this.UiViewSequence.CloseSequenceName = "SwitchOut",
                await Promise.all([this.KcC(), this.Y5i(), this.nQm(), this.gdC()]) } async KcC() { await this
                .OcC.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.OcC.SetCloseCb(() => { UiManager_1.UiManager.OpenView(
                        "KurotatoPauseView") }), this.OcC.SetHelpButtonCallBack(() => { var e =
                        ConfigManager_1.ConfigManager.KurotatoConfig.GetHelpIdAttrSelect();
                    ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(
            e) }) } async Y5i() { await this.eVi.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.eVi.SetAttrPreviewCb(this.Rhv) } async nQm() { await this.ldC
                .CreateThenShowByActorAsync(this.GetButton(5)
                    .GetOwner()), this.ldC.SetFunction(this.mdC) } async gdC() { await this._dC
                    .CreateThenShowByActorAsync(this.GetButton(6)
                        .GetOwner()), this._dC.SetFunction(this.cdC) } OnStart() { this.jcC(), this
                    .e_0(), this.OcC.SetTitleLocalText("Kurotato_Reward_Title") } jcC() { var e =
                    ModelManager_1.ModelManager.KurotatoModel,
                    t = ConfigManager_1.ConfigManager.KurotatoConfig,
                    i = e.GetChestItemId(),
                    r = e.GetRoleId(),
                    r = t.GetCharacterById(r),
                    a = r?.RecommendedTags ?? [],
                    r = r?.ExcludedRecommendItemIds ?? []; const n = t.GetItemConfigByItemId(i)
                    ?.Tags ?? [];
                t = r.includes(i);
                this.eVi.Refresh({ Id: i, SelectionId: 0, Cost: 0, HasBuy: !1, IsRecommend: !t && a
                            .some(e => n.includes(e)), CardType: 1, HasLock: !1, ShowLock: !1 }),
                    this.ldC.SetLocalTextNew("PrefabTextItem_538048862_Text", e
                .GetChestSoldPrice()) } e_0() { var e = ModelManager_1.ModelManager.KurotatoModel,
                    t = e.GetChestRewardIndex(),
                    e = e.GetChestRewardCount();
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                    "PrefabTextItem_1132806154_Text", t.toString(), e.toString()
            ) } async ddC() { var e = this.aD0();
                await ControllerHolder_1.ControllerHolder.KurotatoController
                    .RequestKurotatoChestRewardSelect(!1) && e && this
        .CloseMe() } async fdC() { var e = this.aD0();
                await ControllerHolder_1.ControllerHolder.KurotatoController
                    .RequestKurotatoChestRewardSelect(!0) && e && this
            .CloseMe() } aD0() { var e = ModelManager_1.ModelManager.KurotatoModel,
                    t = e.GetChestRewardCount(); return 0 < t && e.GetChestRewardIndex() >=
                    t } } exports.KurotatoBoxDropMainView = KurotatoBoxDropMainView;
//# sourceMappingURL=KurotatoBoxDropMainView.js.map
