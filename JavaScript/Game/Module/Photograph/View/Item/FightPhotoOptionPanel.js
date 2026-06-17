"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FightPhotoOptionPanel = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
PhotographDefine_1 = require("../../PhotographDefine");
FightPhotoConditionItem_1 = require("./FightPhotoConditionItem");
FightPhotoOptionItem_1 = require("./FightPhotoOptionItem");
class FightPhotoOptionPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Xzd = [];
        this.Yzd = new Map;
        this.yEd = void 0;
        this.o8a = void 0;
        this.TDe = void 0;
        this.Bqe = () =>
        {

            var e = new FightPhotoOptionItem_1.FightPhotoOptionItem;
            return e.OnToggleClick = this.N8e, e
        };
        this.n8a = () =>
        {

            return new FightPhotoConditionItem_1.FightPhotoConditionItem
        };
        this.N8e = e =>
        {

            this.yEd.SelectGridProxy(e)
        };
        this.zzd = e =>
        {

            this.Jzd(!e)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIItem], [7, UE.UISprite], [8, UE.UISprite], [9, UE.UIText], [10, UE.UIExtendToggle]];
        this.BtnBindInfo = [[10;
this.zzd]]
    }
    async OnBeforeStartAsync()
    {

        this.yEd = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.Bqe);
        this.o8a = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0); this.n8a), await this.yEd.RefreshByDataAsync(ConfigManager_1.ConfigManager.PhotographConfig.GetAllFightPhotoOptionConfig());
        this.yEd.SelectGridProxy(0);
        this.RefreshCondition();
        this.GetItem(4)?.SetUIActive(!1);
        this.GetSprite(7).SetUIActive(!1);
        this.GetSprite(8).SetUIActive(!0);
        this.yEd.BindScrollValueChange(e =>
        {

            e && (this.GetSprite(7).SetUIActive(0 < e.Y); this.GetSprite(8).SetUIActive(e.Y < 1))
        })
    }
    OnBeforeShow()
    {

        this.kot()
    }
    RefreshCondition()
    {

        var e, i, t;
        o = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode;
        o && o.InProgress ? (e = [], (t = o.PhotographCondition) && 0 === (i = t.Target).Type && e.push(new PhotographDefine_1.FightPhotoConditionData(t.TidTip, i.CommonCondition, !0)), (t = o.CameraCondition) && e.push(new PhotographDefine_1.FightPhotoConditionData(t.TidTip, t.Condition)); this.o8a?.RefreshByData(e); this.RefreshFinishSprite()) : (this.GetVerticalLayout(0)?.RootUIComp.SetUIActive(!1); this.GetText(9)?.SetUIActive(!1); this.GetItem(6)?.SetUIActive(!1))
    }
    RefreshFinishSprite()
    {

        var e = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode;
        e && e.InProgress && (this.GetText(9)?.SetUIActive(!e.CheckRoleInCamera()); this.GetItem(6)?.SetUIActive(e.CheckPhotographCondition()))
    }
    RefreshTip()
    {

        var e = ControllerHolder_1.ControllerHolder.PhotographController.IsFinishCurrentBtNode();
        e = (this.GetItem(4)?.SetUIActive(e), ControllerHolder_1.ControllerHolder.PhotographController.IsFightPhotoCanSettle() ? "PrefabTextItem_4294734977_Text" : "FightPhotoFinishTips");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e)
    }
    SetTipVisible(e)
    {

        this.GetItem(4)?.SetUIActive(e)
    }
    OnBeforeHide()
    {

        this.xHe();
        this.Jzd(!0)
    }
    kot()
    {

        this.xHe();
        this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() =>
        {

            this.RefreshFinishSprite()
        }, 1e3)
    }
    xHe()
    {

        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe); this.TDe = void 0)
    }
    Jzd(e)
    {

        var i, t;
        0 === this.Xzd.length && (i = CommonParamById_1.configCommonParamById.GetIntConfig("FightPhotoHideMonsterDistance"), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(i, 192; this.Xzd));
        for (const o of this.Xzd) o.Valid && o.Entity?.Valid && o.Entity.Active !== e && (e ? (t = this.Yzd.get(o)) && (o.Entity.Enable(t, "FightPhotoOptionPanel.OnHideMonsterToggleClick"); this.Yzd.delete(o)) : (t = o.Entity.Disable("[FightPhotoOptionPanel.OnHideMonsterToggleClick] state为false"); this.Yzd.set(o, t)))
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {

        if (0 !== e.length && "HideEnemy" === e[0])
        {

            var e = this.GetExtendToggle(10)?.GetRootComponent();
            i = this.GetGuideUiItem("2");
            if (e && i) return [e, i]
        }
    }
}
exports.FightPhotoOptionPanel = FightPhotoOptionPanel;
//# sourceMappingURL=FightPhotoOptionPanel.js.map
