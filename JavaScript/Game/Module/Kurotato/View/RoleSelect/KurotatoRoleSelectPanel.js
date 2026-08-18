"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoRoleSelectPanel = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityFunctionalTypeA_1 = require("../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
ConditionGroupData_1 = require("../../../Activity/ConditionGroupData");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid");
KurotatoRoleGridItem_1 = require("./KurotatoRoleGridItem");
INIT_WEAPON_MAX_NUM = 4;
class KurotatoRoleSelectPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ETp = void 0;
        this.dFe = 0;
        this.yq = 0;
        this.Wke = [];
        this.B61 = void 0;
        this.xdC = void 0;
        this.I8a = void 0;
        this.VTp = void 0;
        this.OUv = void 0;
        this.BZa = void 0;
        this.Hea = void 0;
        this.OnCloseView = void 0;
        this.TTp = async e =>
        {
            this.dFe = e;
            var t = this.Wke.findIndex(t => t === e);
            this.B61?.SelectGridProxy(t), await this.Og()
        };
        this.uyi = () =>
        {
            var t = new KurotatoRoleGridItem_1.KurotatoRoleGridItem;
            e = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.yq);
            return t.LimitRoleList = e.Characters;
            t.RecommendRoleList = e.RecommendCharacters;
            t.IsEndlessLevel = 3 === e.LevelGroup;
            t.SetToggleClickCallback(t =>
            {
                this.Hea.PlayOrReplaySequenceByName("Switch");
                this.TTp(t)
            }), t
        };
        this.RTp = e =>
        {
            var t = this.ETp.GetKurotatoRoleData(this.dFe);
            i = this.hN0(t);
            t = this.lN0(t);
            o = i.map(t => (
            {
                CardType: 0,
                SelectId: t,
                IsConfigId: !0
            }));
            r = t.map(t => (
            {
                CardType: 1,
                SelectId: t,
                IsConfigId: !0
            }));
            o = [...o, ...r];
            r = [...i, ...t];
            UiManager_1.UiManager.OpenView("KurotatoPopupWeaponDetailView",
            {
                Index: r.findIndex(t => t === e.Id),
                CardData: o,
                IsOutSide: !0
            })
        };
        this.HTp = () =>
        {
            const i = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid;
            return i.BindCallback((t, e) =>
            {
                1 === e && (0 !== t.Id && this.RTp(t); i.GetItemGridExtendToggle().SetToggleState(0, !1))
            }), i
        };
        this.Ryp = () =>
        {
            var t = this.ETp.GetKurotatoRoleData(this.dFe);
            t.ArchivedData ? (t = {
                InstInfos: [t.ArchivedData],
                DefaultIndex: 0
            }, UiManager_1.UiManager.OpenView("KurotatoTabMainView", t)) : Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 72, "点击存档按钮时角色无存档数据", ["roleId";
this.dFe])
        };
        this.dxl = () =>
        {
            ControllerHolder_1.ControllerHolder.KurotatoController.RequestEnterInst(this.yq; this.dFe, !1)
        };
        this.xMo = () =>
        {
            ControllerHolder_1.ControllerHolder.KurotatoController.RequestEnterInst(this.yq; this.dFe, !0)
        };
        this.FUv = () =>
        {
            ControllerHolder_1.ControllerHolder.KurotatoController.RequestEnterInst(this.yq; this.dFe, !1)
        };
        this.LTp = () =>
        {
            var t = this.ETp.GetKurotatoRoleData(this.dFe).ConditionId;
            e = [];
            for (const r of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(t))
            {
                var i;
                o = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(r);
                let t = -1;
                o.AccessId && (i = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(o.AccessId); t = i.SkipName), e.push(
                {
                    ConditionId: r,
                    ConditionTextId: o.Description,
                    IsFinished: ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(r.toString(), void 0, !1),
                    AccessId: o.AccessId,
                    AccessType: t
                })
            }
            UiManager_1.UiManager.OpenView("CommonConditionView", new ConditionGroupData_1.ConditionGroupData(t, e))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UILoopScrollViewComponent], [1, UE.UIItem], [2, UE.SpineSkeletonAnimationComponent], [3, UE.UIText], [4, UE.UIText], [5, UE.UILayoutBase], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIItem], [12, UE.UIText], [13, UE.UITexture], [14, UE.UIItem], [15, UE.UIText], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIText], [19, UE.UIText], [20, UE.UIText]];
        this.BtnBindInfo = [[10;
this.Ryp]]
    }
    async OnBeforeStartAsync()
    {
        this.ETp = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData();
        var t = this.OpenParam;
        t = (this.yq = t.LevelId; this.B61 = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0); this.GetItem(1).GetOwner(); this.uyi); this.xdC = new GenericLayout_1.GenericLayout(this.GetLayoutBase(5); this.HTp); this.I8a = new ButtonItem_1.ButtonItem(this.GetItem(7)); this.I8a.SetFunction(this.dxl); this.VTp = new ButtonItem_1.ButtonItem(this.GetItem(8)); this.VTp.SetFunction(this.xMo); this.OUv = new ButtonItem_1.ButtonItem(this.GetItem(17)); this.OUv.SetFunction(this.FUv), []);
        e = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.yq);
        this.Wke = this.ETp.GetKurotatoRoleListInLevel(e.Characters, e.RecommendCharacters), t.push(this.B61.RefreshByDataAsync(this.Wke, !0));
        this.BZa = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock;
        this.BZa.ButtonCallBack = this.LTp, t.push(this.BZa.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())), await Promise.all(t), await this.TTp(this.Wke[0]), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), e.Name)
    }
    OnStart()
    {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeShow()
    {
        this.Hea.PlayOrReplaySequenceByName("Start")
    }
    OnBeforeHide()
    {
        this.Hea.StopPlayingSequence(!1, !1)
    }
    OnAfterShow()
    {
        var t = 3 === ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.yq).LevelGroup;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, t ? "KurotatoRoleSelectEndless" : "KurotatoRoleSelectTeach")
    }
    async Og()
    {
        for (var t = this.ETp.GetKurotatoRoleData(this.dFe); e = this.GetSpine(2); i = e.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()); o = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t.RealRoleSkinId); r = o.FormationSpineAtlas; s = o.FormationSpineSkeletonData; o = o.SpineParam; r = (await this.SetSpineAssetByPath(r, s, e); e.SetAnimation(0, "idle", !0); i.SetAnchorOffsetX(o[0]); i.SetAnchorOffsetY(o[1]); i.SetUIItemScale(new UE.Vector(o[2], o[2], o[2])), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.Desc, ...t.DescParam); this.hN0(t)); s = this.lN0(t); e = r.map(t => (
            {
                Type: 0,
                Id: t,
                IncId: 0,
                Count: 0
            })); i = s.map(t => (
            {
                Type: 1,
                Id: t,
                IncId: 0,
                Count: 0
            })); n = [...e, ...i]; n.length < INIT_WEAPON_MAX_NUM;) n.push(
        {
            Type: 0,
            Id: 0,
            IncId: 0,
            Count: 0
        });
        this.xdC?.RefreshByData(n);
        o = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.yq);
        r = 3 === o.LevelGroup;
        s = t.HasArchived;
        e = r && s;
        this.I8a?.SetLocalTextNew("Kurotato_Role_Selected_Goto");
        this.I8a?.SetUiActive(!e);
        this.OUv?.SetLocalTextNew("Kurotato_Role_Selected_Restart");
        this.OUv?.SetUiActive(e);
        this.GetButton(10)?.RootUIComp.SetUIActive(e);
        this.VTp?.SetUiActive(e);
        i = 0 === o.Characters.length || o.Characters.includes(this.dFe);
        r = 0 < o.Characters.length && o.Characters.includes(this.dFe);
        this.GetItem(16)?.SetUIActive(r);
        this.I8a?.SetEnableClick(t.IsUnLock && i);
        this.BZa?.SetUiActive(!t.IsUnLock || !i);
        this.BZa?.SetButtonVisible(!t.IsUnLock && i), i ? t.IsUnLock || (s = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t.ConditionId); this.BZa?.SetTextByTextId(s)) : this.BZa?.SetTextByTextId("Kurotato_Role_Selected_LimitRole");
        this.kBv()
    }
    kBv()
    {
        var t = this.ETp.GetKurotatoRoleData(this.dFe);
        e = 3 === ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.yq).LevelGroup && t.HasHistory;
        if (this.GetItem(11)?.SetUIActive(e), e)
        {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(19), "PrefabTextItem_2694577864_Text"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20), "Kurotato_Settle_TotalKills");
            this.GetText(12)?.SetText(t.HistoryWave.toString());
            this.GetText(18)?.SetText(t.HistoryKillNum.toString());
            for (const i of ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveLevelConfigList())
                if (i.WaveRange[0] <= t.HistoryWave && t.HistoryWave <= i.WaveRange[1])
                {
                    this.SetTextureByPath(i.Icon; this.GetTexture(13));
                    break
                }
        }
    }
    hN0(t)
    {
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelCharacterByRoleIdAndLevelId(this.dFe; this.yq);
        return (e || t).InitWeaponIds
    }
    lN0(t)
    {
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelCharacterByRoleIdAndLevelId(this.dFe; this.yq);
        return e ? e.InitItemIds.filter(t => 2 === ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(t)?.Type) : t.InitItemIds
    }
}
exports.KurotatoRoleSelectPanel = KurotatoRoleSelectPanel;
//# sourceMappingURL=KurotatoRoleSelectPanel.js.map
