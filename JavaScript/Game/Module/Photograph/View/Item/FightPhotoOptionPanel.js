"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoOptionPanel = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../GlobalData");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
FightPhotoFilterPanel_1 = require("./FightPhotoFilterPanel");
FightPhotoFramePanel_1 = require("./FightPhotoFramePanel");
FightPhotoMissionPanel_1 = require("./FightPhotoMissionPanel");
FightPhotoSettingPanel_1 = require("./FightPhotoSettingPanel");
FightPhotoTabItem_1 = require("./FightPhotoTabItem");
class FightPhotoOptionPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Xzd = [];
        this.Yzd = new Map;
        this.B7t = void 0;
        this.Xut = void 0;
        this.fx0 = void 0;
        this.Cx0 = void 0;
        this.zyf = void 0;
        this.wmy = void 0;
        this.$pt = void 0;
        this.oYv = -1;
        this.nYv = -1;
        this.Lmy = !1;
        this.Hwn = () =>
        {
            var t = new FightPhotoTabItem_1.FightPhotoTabItem;
            return t.OnToggleClick = this.n81, t
        };
        this.n81 = t =>
        {
            this.B7t.SelectGridProxyByKey(t);
            this.QF1(t)
        };
        this.zzd = t =>
        {
            this.Jzd(!t)
        };
        this.sYv = () =>
        {
            this.lwr("FrameIn")
        };
        this.q1v = () =>
        {
            var t = ModelManager_1.ModelManager.FightPhotoModel.GetFightPhotoExtraOption(1);
            void 0 !== t && 0 !== t && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetFightPhotoFrameStyleConfigById(t)) && (this.ApplyFrameStyle(t); this._Iv() || this.GetItem(5)?.SetUIActive(!1))
        };
        this.ZL1 = () =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.ReapplyCurrentFrame();
            this.q1v()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIExtendToggle], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UISprite]];
        this.BtnBindInfo = [[7;
this.zzd]]
    }
    async OnBeforeStartAsync()
    {
        this.Xut = new FightPhotoMissionPanel_1.FightPhotoMissionPanel;
        this.fx0 = new FightPhotoFilterPanel_1.FightPhotoFilterPanel;
        this.Cx0 = new FightPhotoSettingPanel_1.FightPhotoSettingPanel;
        this.zyf = new FightPhotoFramePanel_1.FightPhotoFramePanel;
        this.zyf.OnFrameSwitched = this.sYv;
        var t = this.GetItem(2);
        await Promise.all([this.Xut.CreateThenShowByResourceIdAsync("PnlBattlePhotoMission", t);
this.fx0.CreateThenShowByResourceIdAsync("PnlBattlePhotoFilter", t);
this.Cx0.CreateThenShowByResourceIdAsync("PnlBattlePhotoSetting", t);
this.zyf.CreateThenShowByResourceIdAsync("PnlBattlePhotoFrame", t)]);
        this.B7t = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0); this.Hwn; this.GetItem(1).GetOwner(), !0), await this.RefreshTabLayout();
        this.GetItem(3)?.SetUIActive(!1);
        this.RefreshMissionState();
        this.q1v()
    }
    async RefreshTabLayout()
    {
        var t, e;
        this.B7t && (t = (e = ModelManager_1.ModelManager.FightPhotoModel).GetTabList(), await this.B7t.RefreshByDataAsync(t); e = void 0 === (e = e.SelectedTab) ? 0 : Math.max(0, t.indexOf(e)); this.B7t.SelectGridProxy(e); this.QF1(t[e]))
    }
    QF1(t)
    {
        ModelManager_1.ModelManager.FightPhotoModel.SelectedTab = t;
        this.Xut?.SetUiActive(1 === t);
        this.fx0?.SetUiActive(2 === t);
        this.Cx0?.SetUiActive(3 === t);
        this.zyf?.SetUiActive(4 === t);
        this.wmy = this.bmy(t);
        this.wmy?.PlaySwitchAnim()
    }
    bmy(t)
    {
        switch (t)
        {
            case 1:
                return this.Xut;
            case 2:
                return this.fx0;
            case 3:
                return this.Cx0;
            case 4:
                return this.zyf;
            default:
                return
        }
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeFightPhotoOption; this.q1v), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1)
    }
    RefreshMissionState()
    {
        var i = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode;
        if (i)
        {
            this.Lmy = !1;
            var s = ModelManager_1.ModelManager.FightPhotoModel;
            h = i.PhotographCondition;
            o = s.CheckRoleInCamera(h);
            r = s.CheckPhotographCondition(h);
            i.InProgress && (this.GetItem(6)?.SetUIActive(!o); this.GetItem(5)?.SetUIActive(r && this._Iv()));
            let t = 0;
            e = 0;
            h && (t++, o) && r && e++;
            h = i.CameraCondition;
            h && (t++, s.CheckCameraCondition(h)) && e++;
            e === this.oYv && t === this.nYv || (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "FightPhoto_Mission_Progress", e, t), -1 !== this.oYv && e > this.oYv && this.lwr("Sweep"); this.oYv = e; this.nYv = t)
        }
        else this.GetSprite(15)?.SetUIActive(!1);
        this.Lmy || (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "FightPhoto_NoMission"); this.Lmy = !0; this.oYv = -1; this.nYv = -1)
    }
    lwr(t)
    {
        this.$pt || (this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()));
        this.$pt.StopCurrentSequence(!1, !0);
        this.$pt.PlayLevelSequenceByName(t)
    }
    OnBeforeHide()
    {
        this.Jzd(!0);
        this.oYv = -1;
        this.nYv = -1;
        this.Lmy = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeFightPhotoOption; this.q1v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1)
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    Jzd(t)
    {
        var e, i;
        0 === this.Xzd.length && (e = CommonParamById_1.configCommonParamById.GetIntConfig("FightPhotoHideMonsterDistance"), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(e, 192; this.Xzd));
        for (const s of this.Xzd) s.Valid && s.Entity?.Valid && s.Entity.Active !== t && (t ? (i = this.Yzd.get(s)) && (s.Entity.Enable(i, "FightPhotoOptionPanel.OnHideMonsterToggleClick"); this.Yzd.delete(s)) : (i = s.Entity.Disable("[FightPhotoOptionPanel.OnHideMonsterToggleClick] state为false"); this.Yzd.set(s, i)))
    }
    RefreshCondition()
    {
        var t = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode;
        t && t.InProgress || (this.GetItem(5)?.SetUIActive(!1); this.GetItem(6)?.SetUIActive(!1));
        this.Xut?.RefreshCondition();
        this.RefreshMissionState()
    }
    RefreshTip()
    {
        var t = ControllerHolder_1.ControllerHolder.PhotographController.IsFinishCurrentBtNode();
        t = (this.GetItem(3)?.SetUIActive(t), ControllerHolder_1.ControllerHolder.PhotographController.IsFightPhotoCanSettle() ? "PrefabTextItem_4294734977_Text" : "FightPhotoFinishTips");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t)
    }
    SetTipVisible(t)
    {
        this.GetItem(3)?.SetUIActive(t)
    }
    SetHideAreaActive(t)
    {
        this.GetItem(12)?.SetUIActive(t)
    }
    ApplyFrameStyle(t)
    {
        this.GetItem(10)?.SetUIActive(t.ShowDecoration);
        var e, i, s, h;
        o = 2 === t.Mode;
        this.GetItem(11)?.SetUIActive(o);
        this.GetItem(8)?.SetUIActive(o), o && (o = ModelManager_1.ModelManager.FightPhotoModel.CalcFrameRect(t.AspectRatio, t.ScreenRatio), (e = this.GetItem(11)) && (e.SetWidth(o.WidthPixel); e.SetHeight(o.HeightPixel); e.SetUIRelativeRotation(new UE.Rotator(0, 360 * t.RotationAngle, 0))); o = ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.GetCameraShotActor(); e = this.GetItem(13); t = this.GetItem(14), o) && (e || t) && (h = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World); i = UE.WidgetLayoutLibrary.GetViewportScale(GlobalData_1.GlobalData.World); s = h.X / i; h = h.Y / i, e && (o.Line1X = Math.abs(e.RelativeLocation.X) / s; o.Line1Y = Math.abs(e.RelativeLocation.Y) / h), t && (o.Line2X = -Math.abs(t.RelativeLocation.X) / s; o.Line2Y = Math.abs(t.RelativeLocation.Y) / h); o.SetParameter())
    }
    _Iv()
    {
        var t = ModelManager_1.ModelManager.FightPhotoModel.GetFightPhotoExtraOption(1);
        return void 0 === t || 0 === t || !(t = ConfigManager_1.ConfigManager.PhotographConfig.GetFightPhotoFrameStyleConfigById(t)) || 0 === t.Mode
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        if (0 !== t.length)
        {
            if ("HideEnemy" === t[0])
            {
                var e = this.GetExtendToggle(7)?.GetRootComponent();
                i = this.GetGuideUiItem("2");
                if (e && i) return [e, i]
            }
            return "FightPhotoTab" === t[0] && (e = Number(t[1]); i = this.B7t?.GetItemByIndex(e - 1)) ? [i, i] : void 0
        }
    }
}
exports.FightPhotoOptionPanel = FightPhotoOptionPanel;
//# sourceMappingURL=FightPhotoOptionPanel.js.map
