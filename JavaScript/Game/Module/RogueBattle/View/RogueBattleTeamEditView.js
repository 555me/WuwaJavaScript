"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RogueBattleTeamEditView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
UiManager_1 = require("../../../Ui/UiManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonTabComponentData_1 = require("../../Common/TabComponent/CommonTabComponentData");
CommonTabData_1 = require("../../Common/TabComponent/CommonTabData");
CommonTabTitleData_1 = require("../../Common/TabComponent/CommonTabTitleData");
TabComponentWithCaptionItem_1 = require("../../Common/TabComponent/TabComponentWithCaptionItem");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
FormationViewDragController_1 = require("../../Formation/Controller/FormationViewDragController");
FormationDefine_1 = require("../../Formation/FormationDefine");
FormationRoleDragItem_1 = require("../../Formation/View/Slot/FormationRoleDragItem");
MapRoguePanelFetter_1 = require("../../MapRogue/View/Components/MapRoguePanelFetter");
SceneTeamDefine_1 = require("../../SceneTeam/SceneTeamDefine");
RogueBattleLinkItem_1 = require("../Component/RogueBattleLinkItem");
RogueBattleTeamEditSlot_1 = require("../Component/RogueBattleTeamEditSlot");
RogueBattleTeamEditTab_1 = require("../Component/RogueBattleTeamEditTab");
RogueBattleTeamRoleSelectView_1 = require("./RogueBattleTeamRoleSelectView");
MAX_FORMATION_NUM = 1;
class RogueBattleTeamEditView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.PLu = void 0;
        this.Ivu = void 0;
        this.xLu = [];
        this.Ivt = void 0;
        this.wu1 = !1;
        this.tM1 = void 0;
        this.BT1 = () =>
        {
            var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam);
            e && UiManager_1.UiManager.OpenView("RogueBattleEnvironmentBuffView", e.Data.Yr1?.Vy_)
        };
        this.kT1 = () =>
        {
            var e;
            this.wu1 || (e = new RogueBattleTeamRoleSelectView_1.RogueBattleTeamEditData(this.Ivt.GetSelectedIndex(); this.ULu), UiManager_1.UiManager.OpenView("RogueBattleTeamRoleSelectView", e))
        };
        this.zo1 = e =>
        {
            var t;
            this.wu1 || (t = new RogueBattleTeamRoleSelectView_1.RogueBattleTeamEditData(this.Ivt.GetSelectedIndex(); this.ULu), UiManager_1.UiManager.OpenView("RogueBattleTeamRoleSelectView", t))
        };
        this.L1i = () =>
        {
            var e = () =>
            {
                if (!this.wu1)
                {
                    this.GetItem(9).SetUIActive(!0);
                    this.tM1?.PlaySequencePurely("Progressing");
                    const t = this.OpenParam;
                    var e = new UiAsyncTask_1.UiAsyncTask("RogueBattleTeamEditView.OnClickBtnConfirm", async () =>
                    {
                        this.wu1 = !0, await ControllerHolder_1.ControllerHolder.RogueBattleController.SwitchFormationRequest(this.Ivt.GetSelectedIndex()), await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, ModelManager_1.ModelManager.MapRogueModel.ExecuteOpData(t)
                    });
                    this.RunAsyncTask(e)
                }
            };
            const t = ModelManager_1.ModelManager.MapRogueModel.GameInfo;
            var o = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(this.Ivt.GetSelectedIndex());
            !t.NotTipsInactiveLink && 0 === o.On1 && ModelManager_1.ModelManager.RogueBattleModel.IsAnyBondLinkCanActivate() ? ((o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(348)).HasToggle = !0; o.ToggleTextKey = "RogueRes_LvlHint_Desc", o.FunctionMap.set(1; this.kT1), o.FunctionMap.set(2, e); o.SetToggleFunction(e =>
            {
                t.NotTipsInactiveLink = e
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)) : e()
        };
        this.pxu = () => !this.wu1;
        this.yqe = e =>
        {
            e = FormationDefine_1.formationIndexSprites[e];
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
            e = new CommonTabData_1.CommonTabData(e, new CommonTabTitleData_1.CommonTabTitleData("RogueRes_TeamName"));
            return e.SetSmallIcon(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_TeamTitle")), e
        };
        this.l6c = o =>
        {
            const i = ModelManager_1.ModelManager.RogueBattleModel?.GetFormationDataByIndex(o);
            i && this.xLu.forEach((e, t) =>
            {
                t >= i.Q6n.length ? e.UpdateRoleInfo(0, o) : e.UpdateRoleInfo(i.Q6n[t], o)
            });
            this.Og()
        };
        this.ULu = async e =>
        {
            var o = this.Ivt.GetSelectedIndex();
            t = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(o);
            if (t.Q6n !== e)
            {
                await ControllerHolder_1.ControllerHolder.RogueBattleController.ChangeFormationAllListRequest(o, e);
                var i = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(o);
                let t = 0;
                for (let e = 0; e < i.Q6n.length; e++) 0 !== i.Q6n[e] && (this.xLu[t].UpdateRoleInfo(i.Q6n[e], o), t++);
                for (let e = t; e < this.xLu.length; e++) this.xLu[e].UpdateRoleInfo(0, o);
                this.Og()
            }
        };
        this.GLg = (o, i, a, r) =>
        {
            const e = this.Ivt.GetSelectedIndex();
            var n = [];
            s = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(e).Q6n;
            for (let t = 1; t < SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; t++)
            {
                let e = s.length >= t ? s[t - 1] : 0;
                t === o && (e = a);
                t === i && (e = r), n.push(e)
            }
            ControllerHolder_1.ControllerHolder.RogueBattleController.ChangeFormationAllListRequest(e, n).then(() =>
            {
                this.xLu[o - 1].UpdateRoleInfo(a, e);
                this.xLu[i - 1].UpdateRoleInfo(r, e)
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UIItem], [8, UE.UISprite], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.L1i], [6;
this.BT1]]
    }
    async OnBeforeStartAsync()
    {
        this.xLu = [new RogueBattleTeamEditSlot_1.RogueBattleTeamEditSlot(0), new RogueBattleTeamEditSlot_1.RogueBattleTeamEditSlot(1), new RogueBattleTeamEditSlot_1.RogueBattleTeamEditSlot(2)];
        this.xLu.forEach(e =>
        {
            e.OnClickCallBack = this.zo1;
            e.OnPointDown = ControllerHolder_1.ControllerHolder.FormationViewDragController.OnFormationRoleViewPointDown;
            e.OnDragStart = ControllerHolder_1.ControllerHolder.FormationViewDragController.OnFormationRoleViewStartDrag;
            e.OnGamePadDown = ControllerHolder_1.ControllerHolder.FormationViewDragController.OnFormationRoleViewGamePadDown;
            e.OnDragMove = ControllerHolder_1.ControllerHolder.FormationViewDragController.OnFormationRoleViewMoveDrag;
            e.OnDragEnd = ControllerHolder_1.ControllerHolder.FormationViewDragController.OnFormationRoleViewEndDrag
        });
        var e = new CommonTabComponentData_1.CommonTabComponentData(() => new RogueBattleTeamEditTab_1.RogueBattleTeamEditTab; this.l6c; this.yqe);
        e = (this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(5), e, () =>
        {}); this.tM1 = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(9)); this.PLu = new RogueBattleLinkItem_1.RogueBattleLinkItem; this.PLu.OnClickCallBack = this.kT1; this.Ivu = new MapRoguePanelFetter_1.MapRoguePanelFetter; this.Ivu.CheckCanOpenMenu = this.pxu, new FormationRoleDragItem_1.FormationRoleDragItem);
        t = (await Promise.all([this.xLu[0].CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.xLu[1].CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.xLu[2].CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.PLu.CreateThenShowByActorAsync(this.GetItem(7).GetOwner());
this.Ivu.CreateThenShowByActorAsync(this.GetItem(10).GetOwner());
this.Ivt.RefreshTabItemByLengthAsync(MAX_FORMATION_NUM), e.CreateByActorAsync(this.GetItem(12).GetOwner())]), new FormationViewDragController_1.FormationDragData);
        t.DragRoleItem = e;
        t.FormationRoleViewList = this.xLu;
        t.ExchangeRoleCallBack = this.GLg, ControllerHolder_1.ControllerHolder.FormationViewDragController.InitDragData(t);
        this.Ivt.SetCloseBtnShowState(!1);
        this.Ivt.SelectToggleByIndex(0, !0)
    }
    OnBeforeDestroy()
    {
        this.tM1?.StopPlayingSequence();
        this.tM1?.Clear();
        this.tM1 = void 0, ControllerHolder_1.ControllerHolder.FormationViewDragController.ClearDragData()
    }
    OnTick(e)
    {
        for (const t of this.xLu) t.OnTick(e)
    }
    Og()
    {
        this.Z6u();
        this.M3e();
        this.sF1()
    }
    Z6u()
    {
        this.PLu?.RefreshLinkInfo(this.Ivt.GetSelectedIndex())
    }
    sF1()
    {
        var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam);
        e && (e = 0 !== (e = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRoomPoolConfig(e.Data.Yr1.Vy_))?.EnvDesc.length || 0 !== e?.MonsterDesc.length; this.GetButton(6).RootUIComp.SetUIActive(e))
    }
    M3e()
    {
        let e = !0;
        for (const t of (ModelManager_1.ModelManager.RogueBattleModel?.GetFormationDataByIndex(this.Ivt.GetSelectedIndex())).Q6n)
            if (0 !== t)
            {
                e = !1;
                break
            } this.GetButton(3).SetSelfInteractive(!e)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        return 0 !== e.length && "FirstFetter" === e[0] ? this.Ivu?.GetGuideUiItemAndUiItemForShowEx(e) : void 0
    }
}
exports.RogueBattleTeamEditView = RogueBattleTeamEditView;
//# sourceMappingURL=RogueBattleTeamEditView.js.map
