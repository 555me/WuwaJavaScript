"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FastReturnUtil = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
LevelEventLockInputState_1 = require("../../LevelGamePlay/LevelEventLockInputState");
LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine");
LevelGeneralController_1 = require("../../LevelGamePlay/LevelGeneralController");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
LogicNodeBase_1 = require("../GeneralLogicTree/BehaviorNode/LogicNode/LogicNodeBase");
GeneralLogicTreeController_1 = require("../GeneralLogicTree/GeneralLogicTreeController");
class FastReturnUtil
{
    static Resolve(e)
    {
        var r, o, t, n, l;
        if (e) return r = this.RUv(e);
        o = e.BtType;
        t = e.GetBlackBoard();
        o === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay ? t.IsTrackBoundToParent ? (l = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(e.TreeConfigId)?.IsInTrackRange() ?? !1; t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(t.BoundParentTreeId), l && t ? (l = FastReturnUtil.AIv(e, "LevelPlay")) && (n = FastReturnUtil.DIv(t)).Node ? (l.NodeId = n.Node.NodeId; l.TreeIncId = t.TreeIncId, l) : void 0 : ((n = FastReturnUtil.AIv(t, "LevelPlay")) && (n.LevelPlayId = e.TreeConfigId), n)) : void 0 : o === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest ? r ? ((l = FastReturnUtil.AIv(e, "LevelPlay")) && (l.LevelPlayId = r.LevelPlayId), l) : FastReturnUtil.AIv(e, "Quest") : void 0
    }
    static AIv(e, r)
    {
        var o, t, n;
        if (e) return t = FastReturnUtil.UIv(e);
        o = FastReturnUtil.DIv(e), t.Node && t.Board?.TrackReturnDungeon ?
        {
            TreeIncId: e.TreeIncId,
            NodeId: t.Node.NodeId,
            LevelPlayId: "LevelPlay" === r ? e.TreeConfigId : void 0,
            TidTip: t.Board.TrackReturnDungeon.TidTip,
            TrackReturnDungeon: t.Board.TrackReturnDungeon,
            Source: r
        } : o.Node && o.Board?.FastReturnMapPos && (t = o.Board.FastReturnMapPos; n = LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(e.BtType, e.TreeIncId, e.TreeConfigId), FastReturnUtil.xIv(t, n)) ?
        {
            TreeIncId: e.TreeIncId,
            NodeId: o.Node.NodeId,
            LevelPlayId: "LevelPlay" === r ? e.TreeConfigId : void 0,
            TidTip: t.TidTip,
            FastReturnMapPos: t,
            Source: r
        } : void 0
    }
    static UIv(e)
    {
        for (const r of e.GetCurrentActiveChildQuestNodes() ?? [])
            if ("ChildQuest" === r.NodeType && r.TrackCustomBoard) return {
                Node: r,
                Board: r.TrackCustomBoard
            };
        return {
            Node: void 0,
            Board: void 0
        }
    }
    static DIv(e)
    {
        for (const o of e.GetCurrentActiveLogicNodes())
            if (o instanceof LogicNodeBase_1.LogicNodeBase)
            {
                var r = o.TrackCustomBoard;
                if (r?.FastReturnMapPos) return {
                    Node: o,
                    Board: r
                }
            } return {
            Node: void 0,
            Board: void 0
        }
    }
    static xIv(e, r)
    {
        if (!e.ShowButtonConditionGroup || 0 === e.ShowButtonConditionGroup.length) return !0;
        for (const o of e.ShowButtonConditionGroup)
            if (LevelGeneralController_1.LevelGeneralController.CheckConditionNew(o, void 0, r, "ClientPreCheck")) return !0;
        return !1
    }
    static Trigger(e, r; o = !1; t = void 0)
    {
        e ? r.FastReturnMapPos ? FastReturnUtil.BIv(e, r, o, t) : r.TrackReturnDungeon && FastReturnUtil.kIv(e, r, t) : t?.()
    }
    static BIv(e, r; o = !1; t = void 0)
    {
        ModelManager_1.ModelManager.FunctionModel.IsLockByBehaviorTree(10015) ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("ErrorCode_200123_Text"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：地图传送功能被禁用，无法传送", ["TreeIncId", e.TreeIncId], ["TreeConfigId", e.TreeConfigId]), t?.()) : ModelManager_1.ModelManager.TeleportModel.AllowTeleportByUi ? LevelEventLockInputState_1.LevelEventLockInputState.InputLimitView.includes("WorldMapView") ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("ErrorCode_200123_Text"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：地图界面被屏蔽，不可传送", ["TreeIncId", e.TreeIncId], ["TreeConfigId", e.TreeConfigId]), t?.()) : (o = o ? 543 : 542, (o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(o)).FunctionMap.set(1, () =>
        {
            t?.()
        }), o.FunctionMap.set(2, () =>
        {
            FastReturnUtil.GIv(r), t?.()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("GenericPrompt_TrialRoleTransmitLimit_TipsText"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：当前不可通过UI传送", ["TreeIncId", e.TreeIncId], ["TreeConfigId", e.TreeConfigId]), t?.())
    }
    static async kIv(e, r; o = void 0)
    {
        const t = r.TrackReturnDungeon?.DungeonId ?? 0;
        if (t)
        {
            var n = ModelManager_1.ModelManager.InstanceDungeonModel.TrialRoleDungeonWhiteList.includes(t);
            if (ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial() && !n) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("GenericPrompt_TrialRoleDungeonsLimit_TipsText"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：试用角色无法进入副本", ["TreeIncId", e.TreeIncId], ["TreeConfigId", e.TreeConfigId], ["DungeonId", t]), o?.();
            else if (ModelManager_1.ModelManager.FunctionModel.IsLockByBehaviorTree(10015)) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("ErrorCode_200123_Text"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：地图传送功能被禁用，无法传送", ["TreeIncId", e.TreeIncId], ["TreeConfigId", e.TreeConfigId], ["DungeonId", t]), o?.();
            else if (ControllerHolder_1.ControllerHolder.InstanceDungeonController.IsForbidDungeon(t)) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("ErrorCode_200123_Text"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：禁用副本", ["TreeIncId", e.TreeIncId], ["TreeConfigId", e.TreeConfigId], ["DungeonId", t]), o?.();
            else if (LevelEventLockInputState_1.LevelEventLockInputState.InputLimitView.includes("WorldMapView")) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("ErrorCode_200123_Text"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：地图界面被屏蔽，不可传送", ["TreeIncId", e.TreeIncId], ["TreeConfigId", e.TreeConfigId]), o?.();
            else
            {
                n = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.IsDungeonArchiveActivate(t);
                const l = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetEntranceIdByInstanceId(t);
                n && l && await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.InstEntranceDetailRequest(l);
                n = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.HasDungeonArchive(t);
                const a = r.TrackReturnDungeon?.IsRegroup ?? !1;
                ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = !1;
                let e = void 0;
                n ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(281)).FunctionMap.set(1, () =>
                {
                    ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = !1, FastReturnUtil.YRe(t, l, r, a), o?.()
                }), e.FunctionMap.set(2, () =>
                {
                    ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = !0, FastReturnUtil.YRe(t, l, r, a), o?.()
                })) : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(544)).FunctionMap.set(1, () =>
                {
                    o?.()
                }), e.FunctionMap.set(2, () =>
                {
                    FastReturnUtil.YRe(t, l, r, a), o?.()
                })), e.FunctionMap.set(0, () =>
                {
                    o?.()
                });
                e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Quest", 74, "快速返回：副本Id解析失败", ["TreeIncId", e.TreeIncId], ["TreeConfigId", e.TreeConfigId]), o?.()
    }
    static YRe(e, r, o, t)
    {
        ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId = e;
        ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EntranceId = r;
        ModelManager_1.ModelManager.EditBattleTeamModel.InstanceMultiEnter = !1;
        var n = ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue;
        l = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        l = !!l && 0 !== l.FightFormationId && t;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：进入副本", ["DungeonId", e], ["EntranceId", r], ["NeedReTeam", l], ["InstanceContinue", n]), l ? (ModelManager_1.ModelManager.EditBattleTeamModel.FastReturnDungeonContext = {
            TreeIncId: o.TreeIncId,
            NodeId: o.NodeId,
            IsContinue: n
        }, ControllerHolder_1.ControllerHolder.EditBattleTeamController.PlayerOpenEditBattleTeamView(e, !1, !1)) : void 0 !== (t = FastReturnUtil.gAv(e)) && ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestFastReturnDungeon(o.TreeIncId, o.NodeId, n, t, () =>
        {})
    }
    static gAv(r)
    {
        var o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(r);
        if (o)
        {
            let e = !1;
            var t = o.TrialRoleFormation;
            if (t && (t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTrialRoleConfig(t)) && (n = 0 < t.MaleFormation.length && 0 < t.FemaleFormation.length; e = t.OnlyTrial && n), e) return [];
            t = ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(o.FightFormationId);
            if (!t) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：副本没有编队配置", ["DungeonId", r]), [];
            var n = t.AutoRole;
            if (!n || 0 === n.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：自动上阵角色列表为空", ["DungeonId", r]), [];
            var l = [];
            for (const a of n) l.push(ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleIdConfigByGroupId(a));
            return l
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Quest", 74, "快速返回：副本配置不存在", ["DungeonId", r])
    }
    static GIv(e)
    {
        var r = e.TreeIncId;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 74, "快速返回：发送服务端请求", ["Source", e.Source], ["TreeIncId", r], ["NodeId", e.NodeId], ["LevelPlayId", e.LevelPlayId ?? 0]), "LevelPlay" === e.Source ? GeneralLogicTreeController_1.GeneralLogicTreeController.RequestLevelPlayFastReturnPos(e.LevelPlayId, r, e.NodeId, () =>
        {}) : GeneralLogicTreeController_1.GeneralLogicTreeController.RequestQuestFastReturnPos(r, e.NodeId, () =>
        {})
    }
    static IsTreeInTrackRange(e)
    {
        return e.GetBlackBoard().ContainTag(13)
    }
    static RUv(e)
    {
        if (e.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest)
        {
            for (const r of e.GetCurrentActiveChildQuestNodes() ?? [])
                if ("ChildQuest" === r.NodeType && r.TrackLevelPlay) return {
                    NodeId: r.NodeId,
                    LevelPlayId: r.TrackLevelPlay.LevelPlayId
                };
            for (const o of e.GetCurrentActiveLogicNodes())
                if (o instanceof LogicNodeBase_1.LogicNodeBase && o.TrackLevelPlay) return {
                    NodeId: o.NodeId,
                    LevelPlayId: o.TrackLevelPlay.LevelPlayId
                }
        }
    }
}
exports.FastReturnUtil = FastReturnUtil;
//# sourceMappingURL=FastReturnUtil.js.map
