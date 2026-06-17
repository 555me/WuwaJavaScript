"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaCollectCardTabView = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
UiManager_1 = require("../../../../Ui/UiManager");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
CardElementCountItem_1 = require("../../Common/CardItem/Item/CardElementCountItem");
CollectGridCardItem_1 = require("../../Common/CardItem/Item/CollectGridCardItem");
PhantomArenaController_1 = require("../../PhantomArenaController");
PhantomArenaDefine_1 = require("../../PhantomArenaDefine");
CollectRewardItem_1 = require("./CollectRewardItem");
CollectRewardPopup_1 = require("./CollectRewardPopup");
class PhantomArenaCollectCardTabView extends UiTabViewBase_1.UiTabViewBase
    {

        constructor()
        {

            super(...arguments);
            this.ActivityId = 0;
            this.CardScrollView = void 0;
            this.H3e = void 0;
            this.Mli = void 0;
            this.S2t = void 0;
            this.MPu = void 0;
            this.kvg = -1;
            this.hoc = (e, t) =>
            {

                2 === ModelManager_1.ModelManager.PhantomArenaModel.GetCardRewardStateById(e) ? this.hOe() : (e = {

                    RewardLists: ModelManager_1.ModelManager.PhantomArenaModel.GetCardRewardPopupTupleData(e),
                    MountItem: t,
                    PosBias: new UE.Vector(0, 30, 0)
                }; this.S2t.Refresh(e))
            };
            this.ZW1 = e =>
            {

                e = {

                    CardId: e,
                    ActivityId: this.ActivityId,
                    CallbackOnClose: this.jgu
                };
                UiManager_1.UiManager.OpenView("CollectCardDetailView", e)
            };
            this.Nnu = () =>
            {

                this.jqe()
            };
            this.Hgu = e =>
            {

                this.cHt(!0);
                this.Hxt();
                this.jqe()
            };
            this.jgu = e =>
            {};
            this.Y5i = () =>
            {

                var e = new CollectGridCardItem_1.CollectGridCardItem;
                return e.CallbackOnClick = this.ZW1, e
            };
            this.rOe = () =>
            {

                var e = new CollectRewardItem_1.CollectRewardItem;
                return e.RewardType = 1;
                e.CallbackClickReward = this.hoc, e
            };
            this.jli = () =>
            {

                var e = new CardElementCountItem_1.CardElementCountItem;
                return e.SelectCallBack = this.qvg, e
            };
            this.qvg = e =>
            {

                this.kvg = e;
                this.cHt(!1)
            }
        }
        OnRegisterComponent()
        {

            this.ComponentRegisterInfos = [[0, UE.UIArtText], [1, UE.UISprite], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UILoopScrollViewComponent], [5, UE.UIItem], [6, UE.UIHorizontalLayout], [7, UE.UIText]]
        }
        async OnBeforeStartAsync()
        {

            this.ActivityId = this.ExtraParams;
            this.S2t = new CollectRewardPopup_1.CollectRewardPopup, await this.S2t.CreateByResourceIdAsync("UiItem_SoundRemnantArenaRewardPopup"; this.RootItem)
        }
        OnStart()
        {

            this.CardScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(4); this.GetItem(5).GetOwner(); this.Y5i);
            this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.rOe);
            this.Mli = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6); this.jli);
            this.MPu = this.GetLoopScrollViewComponent(4).GetContent().GetComponentByClass(UE.UIInturnAnimController.StaticClass())
        }
        OnBeforeShow()
        {

            this.cHt(!0);
            this.Hxt();
            this.jqe()
        }
        OnAfterShow()
        {

            this.UiViewSequence.PlaySequence("Start");
            this.MPu?.Play()
        }
        AddEventListener()
        {

            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardRewardUpdate; this.Nnu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardUnlock; this.Hgu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardOutlookUnlock; this.Hgu)
        }
        RemoveEventListener()
        {

            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardRewardUpdate; this.Nnu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardUnlock; this.Hgu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardOutlookUnlock; this.Hgu)
        }
        cHt(e)
        {

            var t = ModelManager_1.ModelManager.PhantomArenaModel.GetCollectCardDataList(this.ActivityId; this.kvg);
            this.CardScrollView.RefreshByData(t, e)
        }
        Hxt()
        {

            var e, t;
            i = ModelManager_1.ModelManager.PhantomArenaModel.GetCollectCardElementDataList(this.ActivityId);
            this.Mli.RefreshByData(i, () =>
            {

                this.Mli?.SelectGridProxyByKey(this.kvg, !1)
            }), ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this.ActivityId) ? this.GetText(7)?.SetUIActive(!1) : (this.GetText(7)?.SetUIActive(!0); i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(PhantomArenaDefine_1.COLLECT_ELEMENT_PHYSICAL_NAME, ""); e = (t = ModelManager_1.ModelManager.PhantomArenaModel.GetCollectCardElementCount(this.ActivityId).get(0))?.[0] ?? 0; t = t?.[1] ?? 0; this.GetText(7).SetText(StringUtils_1.StringUtils.Format("{

                        0
                    }
                    {

                        1
                    }
                    /{

                    2
                }
                ",i,e.toString(),t.toString())))
            }
            jqe()
            {

                var e = ModelManager_1.ModelManager.PhantomArenaModel.GetCardRewardConfigList(this.ActivityId);
                e = (this.H3e.RefreshByData(e), ModelManager_1.ModelManager.PhantomArenaModel.GetCardUnlockCount(this.ActivityId));
                e = (this.GetArtText(0).SetText(e.toString()), ModelManager_1.ModelManager.PhantomArenaModel.GetCardRewardProgress(this.ActivityId));
                this.GetSprite(1).SetFillAmount(e)
            }
            hOe()
            {

                var e = [];
                for (const t of ModelManager_1.ModelManager.PhantomArenaModel.GetCardRewardConfigList(this.ActivityId)) 2 === ModelManager_1.ModelManager.PhantomArenaModel.GetCardRewardStateById(t) && e.push(t);
                e.length <= 0 || PhantomArenaController_1.PhantomArenaController.CardRewardRequest(e; this.ActivityId)
            }
            OnBeforeHide()
            {

                this.S2t.SetActive(!1)
            }
        }
        exports.PhantomArenaCollectCardTabView = PhantomArenaCollectCardTabView;
        //# sourceMappingURL=PhantomArenaCollectCardTabView.js.map
