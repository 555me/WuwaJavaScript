"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopUtil = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ExploreProgressDefine_1 = require("../../ExploreProgress/ExploreProgressDefine"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    RoleStatePlayContext_1 = require("../View/ViewData/RoleStatePlayContext"),
    RoleViewViewModel_1 = require("../View/ViewData/RoleViewViewModel");
class RoleDevelopUtil {
    static IsHotRoleDevelopValid(e) {
        var o;
        return !(!this.IsHotRole(e) || 1 === (o = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId) && !this.IsRoleInProspectTime(e) || 0 === o || 4 === o)
    }
    static GetCultivateProject(e) {
        e = this.GetCultivateProjectId(e);
        if (void 0 !== e) return ConfigManager_1.ConfigManager.RoleDevConfig.GetCultivateProjectConfig(e)
    }
    static GetCultivateProjectId(e) {
        var e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e),
            o = this.GetCurrentProjectNum();
        if (void 0 !== o) {
            e = e.ProjectGroup;
            if (!(e.length <= o)) return e[o]
        }
    }
    static GetCurrentProjectNum() {
        var e = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel;
        if (e) {
            var o = ConfigManager_1.ConfigManager.RoleDevConfig.GetLevelLimitConfigList();
            if (o)
                for (const r of o) {
                    var t = r.PlayerLevel;
                    if (e >= t[0].Item1 && e <= t[0].Item2) return r.ProjectNum
                }
        }
        return 0
    }
    static CheckIsAllNeedItemsEnough(e) {
        for (const o of e) {
            if (this.IsUnknownItem(o.ItemId)) return !1;
            if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o.ItemId) < o.Count) return !1
        }
        return !0
    }
    static IsUnknownItem(e) {
        return e === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig().UnknownItemId
    }
    static CheckIsItemsHaveUnknownMaterial(e) {
        return e.some(e => this.IsUnknownItem(e.ItemId))
    }
    static SortItemsByQuality(e) {
        return e.sort((e, o) => {
            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId), o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(o.ItemId);
            return (e?.QualityId ?? 0) - (o?.QualityId ?? 0)
        })
    }
    static CalcUpgradeNeedItems(e, o, t) {
        if (e <= 0 || 0 === o.length) return [];
        var r = [];
        let n = e;
        for (const l of o) {
            var a = t(l.ItemId),
                i = Math.ceil(n / a),
                i = Math.min(i, l.Count);
            0 < i && r.push({
                ItemId: l.ItemId,
                Count: i
            }), n -= i * a
        }
        if (0 < n) {
            const s = o[o.length - 1];
            var e = t(s.ItemId),
                o = Math.ceil(n / e);
            0 < o && ((e = r.find(e => e.ItemId === s.ItemId)) ? e.Count += o : r.push({
                ItemId: s.ItemId,
                Count: o
            }))
        }
        return r
    }
    static BuildGroupItemDataByNeedItems(e, o = !1, t = !0, r = !1) {
        var n, a, i, l = new Map;
        for (const _ of e) void 0 !== _.Type ? (n = "" + _.Type, this.MKp(l, n, _.Type, _)) : (n = ConfigManager_1.ConfigManager.RoleDevConfig.GetItemJumpGroupConfig(_.ItemId)) && (a = n.ItemType, i = o ? a + "_" + n.SubGroup : "" + a, this.MKp(l, i, a, _));
        if (r) {
            var s, g, u = ModelManager_1.ModelManager.InventoryModel;
            for ([s, g] of l) {
                let e = !1;
                for (const c of g.Items)
                    if (this.IsUnknownItem(c.ItemId) || u.GetItemCountByConfigId(c.ItemId) < c.Count) {
                        e = !0;
                        break
                    } e || l.delete(s)
            }
        }
        e = Array.from(l.values());
        return t && e.sort((e, o) => e.Type - o.Type), e
    }
    static MKp(e, o, t, r) {
        let n = e.get(o);
        n || (n = {
            Type: t,
            Items: []
        }, e.set(o, n));
        t = n.Items.find(e => e.ItemId === r.ItemId);
        t ? t.Count += r.Count : n.Items.push(r)
    }
    static IsHotRole(e) {
        return ConfigManager_1.ConfigManager.RoleDevConfig.HasRoleDevProsListConfig(e)
    }
    static IsRoleInProspectTime(e) {
        var o;
        return !!RoleDevelopUtil.IsHotRole(e) && (o = (e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e)).ProspectBeginTime, e = e.ProspectEndTime, !(0 === o || 0 === e || e < o)) && o <= (o = TimeUtil_1.TimeUtil.GetServerTime()) && o <= e
    }
    static IsProspectRole(e) {
        return !!RoleDevelopUtil.IsHotRole(e) && 0 !== (e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId) && 4 !== e && 1 === e
    }
    static IsCurrentVersionProspectRole(e) {
        return !!RoleDevelopUtil.IsHotRole(e) && 2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId && this.IsRoleInProspectTime(e)
    }
    static GetHotRoleGachaId(e, o = !1) {
        if (RoleDevelopUtil.IsHotRole(e)) {
            e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).GachaId;
            if (!o || RoleDevelopUtil.IsGachaValid(e)) return e
        }
    }
    static GetHotRoleSpecialGachaIds(e, o = !1) {
        var t = [];
        if (RoleDevelopUtil.IsHotRole(e))
            for (const r of ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).SpecialGachaId) {
                if (o && !RoleDevelopUtil.IsGachaValid(r.GachaId)) return [];
                t.push(r.GachaId)
            }
        return t
    }
    static GetHotRoleGachaIds(e, o = !1) {
        var t = [],
            r = RoleDevelopUtil.GetHotRoleGachaId(e, o),
            r = (r && t.push(r), RoleDevelopUtil.GetHotRoleSpecialGachaIds(e, o));
        return t.push(...r), t
    }
    static IsGachaValid(e) {
        return ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(e)
    }
    static GetHotWeaponGachaIds(e, o = !1) {
        return !RoleDevelopUtil.IsHotRole(e) || 4 !== ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId ? [] : RoleDevelopUtil.GetHotRoleGachaIds(e, o)
    }
    static OpenWeaponReplaceView(e, o, t) {
        t = t ?? new RoleViewViewModel_1.RoleViewViewModel(e, !UiSceneManager_1.UiSceneManager.HasRoleSystemRoleActor()), t.RoleId = e, t.WeaponIncId = o, t.NeedShowOnViewPlayingStartSequence = !0, t.NeedHideOnViewPlayingCloseSequence = !0, t.FadeInCurveId = "RoleFadeInCurve", t.FadeOutCurveId = "RoleFadeOutCurve", e = new RoleStatePlayContext_1.RoleStatePlayContext, e.RoleState = 6, e.ReLoop = !0, t.RoleStatePlayContextOnShow = e, o = new RoleStatePlayContext_1.RoleStatePlayContext;
        o.RoleState = 1, t.RoleStatePlayContextOnHide = o, ControllerHolder_1.ControllerHolder.RoleController.OpenRoleViewByViewModel("WeaponReplaceView", t)
    }
    static GetDefaultRecommendFetterGroupId(e) {
        e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(e);
        return e ? (RoleDevelopUtil.SortVisionFetterRecommendInfo(e), e[0].GetRecommendFetterGroupId()) : 0
    }
    static SortVisionFetterRecommendInfo(e) {
        return e.sort((e, o) => o.GetUsage() - e.GetUsage()), e
    }
    static CreatePhantomSuitDataList(e, o, t) {
        var r, n, a = [];
        return o && 0 !== o.length && (o = o.find(e => e.GetRecommendFetterGroupId() === t)) && (n = o.GetRecommendFetterGroupId(), r = o.GetFetterType(), ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(n)) && (a.push({
            DevelopRoleId: e,
            FetterGroupId: n,
            VisionFetterRecommendInfo: o
        }), 1 === r) && 0 < (n = o.GetSpecialFetterSubGroupId()) && ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(n) && a.push({
            DevelopRoleId: e,
            FetterGroupId: n,
            VisionFetterRecommendInfo: o
        }), a
    }
    static CreateFetterGroupVisionSuitItem(e, o) {
        var t = ModelManager_1.ModelManager.PhantomBattleModel?.GetFetterGroupMonsterIdArray(e);
        if (t && 0 !== t.length) {
            t = t.filter(e => this.U7d(e, 4)).map(e => ({
                MonsterId: e,
                QualityId: 0,
                RoleId: 0
            }));
            if (0 !== t.length) return {
                Name: "Cost4",
                ButtonName: "RoleProject_Button02",
                ItemType: 0,
                TypeIcon: "",
                MonsterDataList: t,
                RewardDataList: [],
                DungeonId: 0,
                FetterGroupId: e,
                RoleId: o
            }
        }
    }
    static CreateDungeonVisionSuitItem(e) {
        if (e) {
            var o = ModelManager_1.ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(e);
            if (o && !o.IsLock) {
                o = o.Conf;
                if (o) return {
                    Name: o.Name || "",
                    ButtonName: "RoleProject_Button03",
                    ItemType: 1,
                    TypeIcon: o.BigIcon,
                    MonsterDataList: [],
                    RewardDataList: this.Ysd(o),
                    DungeonId: e,
                    FetterGroupId: 0,
                    RoleId: 0
                }
            }
        }
    }
    static U7d(e, o) {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig?.GetPhantomItemByMonsterId(e);
        return !(!e || 0 === e.length) && (e = e[0].Rarity, (ConfigManager_1.ConfigManager.PhantomBattleConfig?.GetPhantomRareConfig(e))?.Cost === o)
    }
    static Ysd(e) {
        var o = [];
        if (e.ShowRewardMap) {
            e = 63 === e.Secondary || 64 === e.Secondary ? ConfigManager_1.ConfigManager.AdventureModuleConfig.GetNightMareShowReward(e.ShowRewardMapCalabash) : ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(e.ShowRewardMap);
            if (e)
                for (var [t, r] of e) o.push({
                    ItemId: t,
                    Count: r,
                    HaveFinish: !1
                })
        }
        return o
    }
    static ConvertSkillItemJumpTypes(e) {
        var o, t, r = new Map;
        for (const n of e) !n || n.ArrayInt.length < 2 || (o = n.ArrayInt[0], t = n.ArrayInt[1], r.set(o, t));
        return r
    }
    static HandleItemJump(e, o) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] ---------\x3e> 触发角色培养素材跳转", ["roleId", e], ["groupType", o.Type], ["itemCount", o.Items.length]);
        var e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e),
            t = this.ConvertSkillItemJumpTypes(e.SkillItemJumpType);
        for (const l of o.Items)
            if (!this.IsUnknownItem(l.ItemId)) {
                var r = ConfigManager_1.ConfigManager.RoleDevConfig.GetItemJumpGroupConfig(l.ItemId);
                if (r) {
                    let e = !1;
                    var n = r.ItemType,
                        a = r.DetectionType,
                        i = t.get(n) ?? 0;
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 根据素材跳转配置执行跳转", ["itemId", l.ItemId], ["itemType", n], ["jumpType", a], ["priorityIndex", i]), e = 1 === a ? this.HandleDungeonDetectionJump(r.DetectionID, i) : 2 === a ? this.HandleSilentDetectionJump(r.DetectionID, i) : this.HandlePathJump(r.JumpGroup, l.ItemId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] ---------\x3e> 角色培养素材跳转结果", ["itemId", l.ItemId], ["result", e]), e) return !0
                } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 没有素材跳转配置, 跳过", ["itemId", l.ItemId])
            } return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 所有素材均未跳转成功"), !1
    }
    static HandlePathJump(e, o) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 处理途径跳转", ["ids", e]);
        for (const r of e) {
            var t = this.CheckAccessPathUnlocked(r);
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 途径跳转结果", ["id", r], ["result", t]), t) return SkipTaskManager_1.SkipTaskManager.RunByConfigId(r, o), !0
        }
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 途径跳转 所有途径均不可用"), !1
    }
    static CheckAccessPathUnlocked(e) {
        var o = ConfigManager_1.ConfigManager.SkipInterfaceConfig?.GetAccessPathConfig(e);
        return !o || 2 !== o.SkipName || (o = this.CheckDungeonAccessUnlocked(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] CheckAccessPathUnlocked SkipToInstanceEnterEntrance", ["id", e], ["dungeonUnlocked", o]), o)
    }
    static CheckDungeonAccessUnlocked(e) {
        var o = parseInt(e.Val1);
        let t = !1;
        for (const i of ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(o).InstanceDungeonList)
            if (ModelManager_1.ModelManager.InstanceDungeonEntranceModel?.CheckInstanceUnlock(i)) {
                t = !0;
                break
            } var e = parseInt(e.Val3),
            r = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e),
            r = ConfigManager_1.ConfigManager.MapConfig.GetEntityConfigByMapIdAndEntityId(r.MapId, r.EntityConfigId).AreaId,
            n = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(r),
            n = n ? ModelManager_1.ModelManager.AreaModel.GetAreaId(n, ExploreProgressDefine_1.AREA_LEVEL) : 0,
            a = ModelManager_1.ModelManager.MapModel.CheckAreasUnlocked(n);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] CheckDungeonAccessUnlocked", ["entranceId", o], ["isInstanceUnlock", t], ["markId", e], ["areaId", r], ["levelOneAreaId", n], ["isAreaUnlock", a]), t && a
    }
    static HandleSilentDetectionJump(e, o) {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 开阔探测-玩法探测跳转", ["ids", e], ["priorityIndex", o]), e && 0 !== e.length)
            if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection");
            else {
                if (0 < o && o <= e.length) {
                    o = e[o - 1];
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 优先检索", ["id", o]), this.pGp(o)) return !0
                }
                for (const t of e)
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 依次检索", ["id", t]), this.pGp(t)) return !0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 开阔探测-玩法探测跳转 所有id均未成功")
            } return !1
    }
    static HandleDungeonDetectionJump(e, o) {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 开阔探测-副本探测跳转", ["ids", e], ["priorityIndex", o]), e && 0 !== e.length)
            if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection");
            else {
                if (0 < o && o <= e.length) {
                    o = e[o - 1];
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 优先检索", ["id", o]), this.vGp(o)) return !0
                }
                for (const t of e)
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 依次检索", ["id", t]), this.vGp(t)) return !0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 开阔探测-副本探测跳转 所有id均未成功")
            } return !1
    }
    static yGp(e, o, t) {
        if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel()) return !1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 尝试提前开放探测跳转", ["detectionId", e], ["soundAreaType", o], ["preOpenId", t]);
        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(380);
        return r.FunctionMap.set(2, () => {
            ControllerHolder_1.ControllerHolder.AdventureGuideController.HandlePreOpenDetection(e, o, t)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r), !0
    }
    static vGp(e) {
        var o, t, r;
        return !!e && ((o = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(e)) ? (t = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 副本探测数据", ["confId", e], ["isLock", o.IsLock], ["preOpenActive", t], ["dungeonId", o.Conf.DungeonId]), o.IsLock ? !!t && this.yGp(o.Conf.Id, 0, o.Conf.PreOpenId) : t ? this.yGp(o.Conf.Id, 0, o.Conf.PreOpenId) : (t = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(o.Conf.DungeonId)) ? ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(t.MarkId) ? (r = 2 !== o.Conf.Secondary ? Protocol_1.Aki.Protocol.r8n.sxu : Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 请求副本探测", ["detectionType", r], ["dungeonId", o.Conf.DungeonId], ["confId", o.Conf.Id]), ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(r, [o.Conf.DungeonId], o.Conf.Id), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 副本入口标记未解锁", ["markId", t.MarkId]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 副本没有副本入口配置", ["dungeonId", o.Conf.DungeonId]), !1)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 未找到副本探测数据", ["confId", e]), !1))
    }
    static pGp(e) {
        var o, t;
        return !!e && ((o = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(e)) ? (t = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 玩法探测数据", ["confId", e], ["isLock", o.IsLock], ["preOpenActive", t], ["markId", o.Conf.MarkId]), o.IsLock ? !!t && this.yGp(o.Conf.Id, 1, o.Conf.PreOpenId) : t ? this.yGp(o.Conf.Id, 1, o.Conf.PreOpenId) : ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(o.Conf.MarkId) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 请求玩法探测", ["confId", o.Conf.Id], ["levelPlayList", o.Conf.LevelPlayList]), ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, o.Conf.LevelPlayList, o.Conf.Id), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 玩法入口标记未解锁", ["markId", o.Conf.MarkId]), !1)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 未找到玩法探测数据", ["confId", e]), !1))
    }
    static GetDungeonTypesForMaterial(e) {
        switch (e) {
            case 1:
            case 2:
                return [19];
            case 4:
                return [4];
            case 5:
                return [7];
            case 7:
                return [21];
            default:
                return []
        }
    }
}
exports.RoleDevelopUtil = RoleDevelopUtil;
//# sourceMappingURL=RoleDevelopUtil.js.map