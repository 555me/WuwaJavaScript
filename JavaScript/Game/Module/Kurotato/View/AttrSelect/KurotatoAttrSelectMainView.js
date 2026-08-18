"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoAttrSelectMainView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../Ui/UiManager");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
KurotatoAttrSelectCard_1 = require("./KurotatoAttrSelectCard");
KurotatoCommonPopupPanel_1 = require("./KurotatoCommonPopupPanel");
class KurotatoAttrSelectMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.OcC = new KurotatoCommonPopupPanel_1.KurotatoCommonPopupPanel;
        this.GcC = void 0;
        this.Wey = !1;
        this.FcC = () =>
        {
            var e;
            this.Wey || ((e = ModelManager_1.ModelManager.KurotatoModel).BattleData.GetCurrencyCount() < e.GetRefreshCost() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Kurotato_Insufficient_Gold_Coins") : (this.Wey = !0, ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoUpgradeRewardRefresh().then(e =>
            {
                e || (this.Wey = !1)
            })))
        };
        this.NcC = e =>
        {
            this.VcC(e)
        };
        this.HcC = () =>
        {
            this.Wey = !1;
            this.jcC();
            this.$cC();
            this.a_0()
        };
        this.fSv = (e, t, r) =>
        {
            if (t)
            {
                this.OcC.ShowAttrPreview(r);
                for (const i of this.GcC?.GetLayoutItemList() ?? []) i.GetSelectionId() !== e && i.ClearAttrPreviewSelection()
            }
            else this.OcC.ClearAttrPreview()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UIText]];
        this.BtnBindInfo = [[4;
this.FcC]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnUpgradeRewardDataChanged; this.HcC)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnUpgradeRewardDataChanged; this.HcC)
    }
    async OnBeforeStartAsync()
    {
        this.WcC(), await Promise.all([this.KcC()])
    }
    async KcC()
    {
        await this.OcC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.OcC.SetCloseCb(() =>
        {
            UiManager_1.UiManager.OpenView("KurotatoPauseView")
        });
        this.OcC.SetHelpButtonCallBack(() =>
        {
            var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetHelpIdAttrSelect();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        })
    }
    WcC()
    {
        this.GcC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), () =>
        {
            var e = new KurotatoAttrSelectCard_1.KurotatoAttrSelectCard;
            return e.SetFunctionCb(this.NcC);
            e.SetAttrPreviewCb(this.fSv), e
        })
    }
    OnStart()
    {
        this.jcC();
        this.$cC();
        this.a_0();
        this.OcC.SetTitleLocalText("Kurotato_LevelUp_Title")
    }
    OnBeforeShow()
    {
        this.OcC.HideAttrChangeFx();
        this.HcC()
    }
    jcC()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        const i = ConfigManager_1.ConfigManager.KurotatoConfig;
        var t = e.GetRoleId();
        t = i.GetCharacterById(t);
        const o = t?.RecommendedTags ?? [];
        a = t?.ExcludedRecommendItemIds ?? [];
        this.OcC.ClearAttrPreview();
        for (const r of this.GcC?.GetLayoutItemList() ?? []) r.ClearAttrPreviewSelection();
        this.GcC.RefreshByData(e.GetUpgradeRewardData().map(e =>
        {
            const t = i.GetItemConfigByItemId(e.L8n)?.Tags ?? [];
            var r = a.includes(e.L8n);
            return {
                ItemId: e.L8n,
                SelectionId: e.IJg,
                IsRecommend: !r && o.some(e => t.includes(e)),
                SelectType: 1
            }
        }), void 0, !0)
    }
    iey()
    {
        this.OcC.ClearAttrPreview();
        this.GcC?.RefreshByData([])
    }
    $cC()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        t = e.GetRefreshCost();
        r = this.GetText(5);
        e = (r.SetText(t.toString()); this.GetText(6).SetUIActive(!1), e.BattleData.GetCurrencyCount() < t);
        this.GetButton(4).SetSelfInteractive(!e);
        r.SetChangeColor(e, r.changeColor)
    }
    a_0()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        t = e.GetUpgradeRewardIndex();
        e = e.GetUpgradeRewardCount();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "Kurotato_Levelchoose", t.toString(), e.toString())
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        if ("UpgradeRecommend" === e[0])
        {
            var t = Number(e[1]) - 1;
            if (!(t < 0 || Number.isNaN(t))) return this.pCv(t)?.GetGuideUiItemAndUiItemForShowEx(e)
        }
    }
    pCv(e)
    {
        let t = 0;
        for (const r of this.GcC?.GetLayoutItemList() ?? [])
            if (r.IsRecommend())
            {
                if (t === e) return r;
                t++
            }
    }
    async VcC(e)
    {
        var t;
        this.Wey || (this.Wey = !0; t = ModelManager_1.ModelManager.KurotatoModel.GetUpgradeRewardIndex(), await ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoUpgradeRewardSelect(e) ? ModelManager_1.ModelManager.KurotatoModel.GetUpgradeRewardIndex() === t && this.iey() : this.Wey = !1)
    }
}
exports.KurotatoAttrSelectMainView = KurotatoAttrSelectMainView;
//# sourceMappingURL=KurotatoAttrSelectMainView.js.map
