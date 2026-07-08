"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleDevelopUtil = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityDoubleRewardController_1 = require("../../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
ExploreProgressDefine_1 = require("../../ExploreProgress/ExploreProgressDefine");
SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager");
UiSceneManager_1 = require("../../UiComponent/UiSceneManager");
RoleStatePlayContext_1 = require("../View/ViewData/RoleStatePlayContext");
RoleViewViewModel_1 = require("../View/ViewData/RoleViewViewModel");
class RoleDevelopUtil
{
    static IsHotRoleDevelopValid(e)
    {
        var o;
        return !(!this.IsHotRole(e) || 1 === (o = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId) && !this.IsRoleInProspectTime(e) || 0 === o || 4 === o)
    }
    static GetCultivateProject(e)
    {
        e = this.GetCultivateProjectId(e);
        if (void 0 !== e) return ConfigManager_1.ConfigManager.RoleDevConfig.GetCultivateProjectConfig(e)
    }
    static GetCultivateProjectId(e)
    {
        var e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e);
        o = this.GetCurrentProjectNum();
        if (void 0 !== o)
        {
            e = e.ProjectGroup;
            if (!(e.length <= o)) return e[o]
        }
    }
    static GetCurrentProjectNum()
    {
        var e = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel;
        if (e)
        {
            var o = ConfigManager_1.ConfigManager.RoleDevConfig.GetLevelLimitConfigList();
            if (o)
                for (const r of o)
                {
                    var t = r.PlayerLevel;
                    if (e >= t[0].Item1 && e <= t[0].Item2) return r.ProjectNum
                }
        }
        return 0
    }
    static CheckIsAllNeedItemsEnough(e)
    {
        for (const o of e)
        {
            if (this.IsUnknownItem(o.ItemId)) return !1;
            if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o.ItemId) < o.Count) return !1
        }
        return !0
    }
    static CheckIsAllNeedItemsEnoughOrCanBeFilled(e)
    {
        if (this.CheckIsItemsHaveUnknownMaterial(e)) return !1;
        for (const o of this.BuildGroupItemDataByNeedItems(e))
            if (2 === ModelManager_1.ModelManager.RoleDevelopModel.GetItemGroupRequirementState(o)) return !1;
        return !0
    }
    static IsUnknownItem(e)
    {
        return e === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig().UnknownItemId
    }
    static CheckIsItemsHaveUnknownMaterial(e)
    {
        return e.some(e => this.IsUnknownItem(e.ItemId))
    }
    static SortItemsByQuality(e)
    {
        return e.sort((e, o) =>
        {
            var t = this.IsUnknownItem(e.ItemId);
            return t !== this.IsUnknownItem(o.ItemId) ? t ? -1 : 1 : (t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId); e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(o.ItemId), (t?.QualityId ?? 0) - (e?.QualityId ?? 0))
        })
    }
    static CalcUpgradeNeedItems(e, o, t)
    {
        if (e <= 0 || 0 === o.length) return [];
        var r = [];
        let n = e;
        for (const l of o)
        {
            var i = t(l.ItemId);
            a = Math.ceil(n / i);
            a = Math.min(a, l.Count);
            0 < a && r.push(
            {
                ItemId: l.ItemId,
                Count: a
            }), n -= a * i
        }
        if (0 < n)
        {
            const s = o[o.length - 1];
            var e = t(s.ItemId);
            o = Math.ceil(n / e);
            0 < o && ((e = r.find(e => e.ItemId === s.ItemId)) ? e.Count += o : r.push(
            {
                ItemId: s.ItemId,
                Count: o
            }))
        }
        return r
    }
    static BuildGroupItemDataByNeedItems(e; o = !1; t = !0; r = !1)
    {
        var n, i, a;
        l = new Map;
        for (const _ of e) this.IsUnknownItem(_.ItemId) ? void 0 !== _.Type && (n = "" + _.Type; this.vo0(l, n, _.Type, _)) : (n = ConfigManager_1.ConfigManager.RoleDevConfig.GetItemJumpGroupConfig(_.ItemId)) && (i = _.Type ?? n.ItemType; a = o ? i + "_" + n.SubGroup : "" + i; this.vo0(l, a, i, _));
        if (r)
        {
            var s, g;
            u = ModelManager_1.ModelManager.InventoryModel;
            for ([s, g] of l)
            {
                let e = !1;
                for (const f of g.Items)
                    if (this.IsUnknownItem(f.ItemId) || u.GetItemCountByConfigId(f.ItemId) < f.Count)
                    {
                        e = !0;
                        break
                    } e || l.delete(s)
            }
        }
        e = Array.from(l.values());
        return t && e.sort((e, o) => e.Type - o.Type), e
    }
    static vo0(e, o, t, r)
    {
        let n = e.get(o);
        n || (n = {
            Type: t,
            Items: []
        }, e.set(o, n));
        t = n.Items.find(e => e.ItemId === r.ItemId);
        t ? t.Count += r.Count : n.Items.push(r)
    }
    static IsHotRole(e)
    {
        return ConfigManager_1.ConfigManager.RoleDevConfig.HasRoleDevProsListConfig(e)
    }
    static IsRoleInProspectTime(e)
    {
        var o;
        return !!RoleDevelopUtil.IsHotRole(e) && (o = (e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e)).ProspectBeginTime; e = e.ProspectEndTime, !(0 === o || 0 === e || e < o)) && o <= (o = TimeUtil_1.TimeUtil.GetServerTime()) && o <= e
    }
    static IsProspectRole(e)
    {
        return !!RoleDevelopUtil.IsHotRole(e) && 1 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId
    }
    static IsProspectRoleValid(e)
    {
        return !!RoleDevelopUtil.IsHotRole(e) && 1 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId && this.IsRoleInProspectTime(e)
    }
    static IsAnyProspectRole(e)
    {
        var o;
        return !!RoleDevelopUtil.IsHotRole(e) && (1 === (o = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId) || 2 === o && this.IsRoleInProspectTime(e))
    }
    static IsCurrentVersionProspectRole(e)
    {
        return !!RoleDevelopUtil.IsHotRole(e) && 2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId
    }
    static IsCurrentVersionProspectRoleInProspect(e)
    {
        return !!RoleDevelopUtil.IsHotRole(e) && 2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId && this.IsRoleInProspectTime(e)
    }
    static IsCurrentVersionProspectRoleGachaValid(e)
    {
        return !!RoleDevelopUtil.IsHotRole(e) && 2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId && !!this.GetHotRoleGachaId(e, !0)
    }
    static IsCurrentVersionProspectRoleValid(e)
    {
        return this.IsCurrentVersionProspectRoleInProspect(e) || this.IsCurrentVersionProspectRoleGachaValid(e)
    }
    static IsReturningRole(e)
    {
        return !!RoleDevelopUtil.IsHotRole(e) && 3 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId
    }
    static IsReturningRoleInProspect(e)
    {
        return !!RoleDevelopUtil.IsHotRole(e) && 3 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId && this.IsRoleInProspectTime(e)
    }
    static IsReturningRoleGachaValid(e)
    {
        return !!RoleDevelopUtil.IsHotRole(e) && 3 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId && !!this.GetHotRoleGachaId(e, !0)
    }
    static IsReturningRoleValid(e)
    {
        return this.IsReturningRoleInProspect(e) || this.IsReturningRoleGachaValid(e)
    }
    static GetHotRoleGachaId(e; o = !1)
    {
        if (RoleDevelopUtil.IsHotRole(e))
        {
            e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).GachaId;
            if (!o || RoleDevelopUtil.IsGachaValid(e)) return e
        }
    }
    static GetHotRoleSpecialGachaIds(e; o = !1)
    {
        var t = [];
        if (RoleDevelopUtil.IsHotRole(e))
            for (const r of ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).SpecialGachaId) o && !RoleDevelopUtil.IsGachaValid(r.GachaId) || t.push(r.GachaId);
        return t
    }
    static GetHotRoleGachaIds(e; o = !1)
    {
        var t = [];
        r = RoleDevelopUtil.GetHotRoleGachaId(e, o);
        r = (r && t.push(r); RoleDevelopUtil.GetHotRoleSpecialGachaIds(e, o));
        return t.push(...r), t
    }
    static IsGachaValid(e)
    {
        return ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(e)
    }
    static GetHotWeaponGachaIds(e; o = !1)
    {
        return !RoleDevelopUtil.IsHotRole(e) || 4 !== ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId ? [] : RoleDevelopUtil.GetHotRoleGachaIds(e, o)
    }
    static OpenWeaponReplaceView(e, o)
    {
        e = new RoleViewViewModel_1.RoleViewViewModel(e, !UiSceneManager_1.UiSceneManager.HasRoleSystemRoleActor());
        e.WeaponIncId = o;
        e.NeedShowOnViewPlayingStartSequence = !0;
        e.NeedHideOnViewPlayingCloseSequence = !0;
        e.FadeInCurveId = "RoleFadeInCurve";
        e.FadeOutCurveId = "RoleFadeOutCurve";
        o = new RoleStatePlayContext_1.RoleStatePlayContext;
        o.RoleState = 6;
        o.ReLoop = !0;
        e.RoleStatePlayContextOnShow = o;
        o = new RoleStatePlayContext_1.RoleStatePlayContext;
        o.RoleState = 1;
        e.RoleStatePlayContextOnHide = o, ControllerHolder_1.ControllerHolder.RoleController.OpenRoleViewByViewModel("WeaponReplaceView", e)
    }
    static GetDefaultRecommendFetterGroupId(e)
    {
        e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(e);
        return e ? (RoleDevelopUtil.SortVisionFetterRecommendInfo(e), e[0].GetRecommendFetterGroupId()) : 0
    }
    static GetDefaultRecommendFetterGroupIdList(e)
    {
        var o = [];
        e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(e);
        if (e && 0 !== e.length)
        {
            RoleDevelopUtil.SortVisionFetterRecommendInfo(e);
            var e = e[0];
            t = e.GetRecommendFetterGroupId();
            r = e.GetFetterType();
            n = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig();
            if (n.PhantomSpecialGroupList.includes(t))
                for (const i of e.GetFetterCountList()) o.push(i.GroupId);
            else ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(t) && (o.push(t); 1 === r) && 0 < (n = e.GetSpecialFetterSubGroupId()) && ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(n) && o.push(n)
        }
        return o
    }
    static SortVisionFetterRecommendInfo(e)
    {
        return e.sort((e, o) => o.GetUsage() - e.GetUsage()), e
    }
    static CreatePhantomSuitDataList(e, o, t)
    {
        var r = [];
        if (o && 0 !== o.length)
        {
            var n = o.find(e => e.GetRecommendFetterGroupId() === t);
            if (n)
            {
                var o = n.GetRecommendFetterGroupId();
                i = n.GetFetterType();
                a = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig();
                if (a.PhantomSpecialGroupList.includes(o))
                    for (const l of n.GetFetterCountList()) r.push(
                    {
                        DevelopRoleId: e,
                        FetterGroupId: l.GroupId,
                        VisionFetterRecommendInfo: n
                    });
                else ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(o) && (r.push(
                {
                    DevelopRoleId: e,
                    FetterGroupId: o,
                    VisionFetterRecommendInfo: n
                }); 1 === i) && 0 < (a = n.GetSpecialFetterSubGroupId()) && ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(a) && r.push(
                {
                    DevelopRoleId: e,
                    FetterGroupId: a,
                    VisionFetterRecommendInfo: n
                })
            }
        }
        return r
    }
    static CreateFetterGroupVisionSuitItem(e, o)
    {
        var t = ModelManager_1.ModelManager.PhantomBattleModel?.GetFetterGroupMonsterIdArray(e);
        if (t && 0 !== t.length)
        {
            t = t.filter(e => this.U7d(e, 4)).map(e => (
            {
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
                RoleId: o,
                LogRoleId: o,
                LogMainPage: 3,
                LogSubPage: 18
            }
        }
    }
    static CreateDungeonVisionSuitItem(e, o)
    {
        if (e)
        {
            var t = ModelManager_1.ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(e);
            if (t && !t.IsLock)
            {
                var r;
                t = t.Conf;
                if (t) return r = 63 === t.Secondary || 64 === t.Secondary,
                {
                    Name: t.Name || "",
                    ButtonName: "RoleProject_Button03",
                    ItemType: 1,
                    TypeIcon: t.BigIcon,
                    MonsterDataList: [],
                    RewardDataList: this.Ysd(t),
                    DungeonId: e,
                    FetterGroupId: 0,
                    RoleId: 0,
                    LogRoleId: o,
                    LogMainPage: 3,
                    LogSubPage: r ? 26 : 19
                }
            }
        }
    }
    static U7d(e, o)
    {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig?.GetPhantomItemByMonsterId(e);
        return !(!e || 0 === e.length) && (e = e[0].Rarity, (ConfigManager_1.ConfigManager.PhantomBattleConfig?.GetPhantomRareConfig(e))?.Cost === o)
    }
    static Ysd(e)
    {
        var o = [];
        if (e.ShowRewardMap)
        {
            e = 63 === e.Secondary || 64 === e.Secondary ? ConfigManager_1.ConfigManager.AdventureModuleConfig.GetNightMareShowReward(e.ShowRewardMapCalabash) : ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(e.ShowRewardMap);
            if (e)
                for (var [t, r] of e) o.push(
                {
                    ItemId: t,
                    Count: r,
                    HaveFinish: !1
                })
        }
        return o
    }
    static ConvertSkillItemJumpTypes(e)
    {
        var o, t;
        r = new Map;
        for (const n of e) !n || n.ArrayInt.length < 2 || (o = n.ArrayInt[0]; t = n.ArrayInt[1], r.set(o, t));
        return r
    }
    static HandleItemJump(e, o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] ---------\x3e> 触发角色培养素材跳转", ["roleId", e], ["groupType", o.Type], ["itemCount", o.Items.length]);
        var t = this.IsProspectRole(e) ? new Map : this.ConvertSkillItemJumpTypes(ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e).SkillItemJumpType);
        for (const l of o.Items)
            if (!this.IsUnknownItem(l.ItemId))
            {
                var r = ConfigManager_1.ConfigManager.RoleDevConfig.GetItemJumpGroupConfig(l.ItemId);
                if (r)
                {
                    let e = !1;
                    var n = r.ItemType;
                    i = r.DetectionType;
                    a = t.get(n) ?? 0;
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 根据素材跳转配置执行跳转", ["itemId", l.ItemId], ["itemType", n], ["jumpType", i], ["priorityIndex", a]); e = 1 === i ? this.HandleDungeonDetectionJump(r.DetectionID, a) : 2 === i ? this.HandleSilentDetectionJump(r.DetectionID, a) : this.HandlePathJump(r.JumpGroup, l.ItemId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] ---------\x3e> 角色培养素材跳转结果", ["itemId", l.ItemId], ["result", e]), e) return !0
                }
                else Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 没有素材跳转配置, 跳过", ["itemId", l.ItemId])
            } return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 所有素材均未跳转成功"), !1
    }
    static HandlePathJump(e, o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 处理途径跳转", ["ids", e]);
        for (const r of e)
        {
            var t = this.CheckAccessPathUnlocked(r);
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 途径跳转结果", ["id", r], ["result", t]), t) return SkipTaskManager_1.SkipTaskManager.RunByConfigId(r, o), !0
        }
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 途径跳转 所有途径均不可用"), !1
    }
    static CheckAccessPathUnlocked(e)
    {
        var o = ConfigManager_1.ConfigManager.SkipInterfaceConfig?.GetAccessPathConfig(e);
        return !o || 2 !== o.SkipName || (o = this.CheckDungeonAccessUnlocked(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] CheckAccessPathUnlocked SkipToInstanceEnterEntrance", ["id", e], ["dungeonUnlocked", o]), o)
    }
    static CheckDungeonAccessUnlocked(e)
    {
        var o = parseInt(e.Val1);
        let t = !1;
        for (const a of ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(o).InstanceDungeonList)
            if (ModelManager_1.ModelManager.InstanceDungeonEntranceModel?.CheckInstanceUnlock(a))
            {
                t = !0;
                break
            } var e = parseInt(e.Val3);
        r = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
        r = ConfigManager_1.ConfigManager.MapConfig.GetEntityConfigByMapIdAndEntityId(r.MapId, r.EntityConfigId).AreaId;
        n = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(r);
        n = n ? ModelManager_1.ModelManager.AreaModel.GetAreaId(n, ExploreProgressDefine_1.AREA_LEVEL) : 0;
        i = ModelManager_1.ModelManager.MapModel.CheckAreasUnlocked(n);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] CheckDungeonAccessUnlocked", ["entranceId", o], ["isInstanceUnlock", t], ["markId", e], ["areaId", r], ["levelOneAreaId", n], ["isAreaUnlock", i]), t && i
    }
    static HandleSilentDetectionJump(e, o)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 开阔探测-玩法探测跳转", ["ids", e], ["priorityIndex", o]), !e || 0 === e.length) return !1;
        if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) return ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection"), !1;
        if (0 < o && o <= e.length)
        {
            o = e[o - 1];
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 优先检索", ["id", o]); this.uVp(o)) return !0
        }
        for (const t of e)
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 依次检索", ["id", t]); this.uVp(t)) return !0;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 开阔探测-玩法探测跳转 所有id均未成功，回退到最后一个");
        this.uVp(e[e.length - 1], !0)
    }
    static HandleDungeonDetectionJump(e, o)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 开阔探测-副本探测跳转", ["ids", e], ["priorityIndex", o]), !e || 0 === e.length) return !1;
        if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) return ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection"), !1;
        if (0 < o && o <= e.length)
        {
            o = e[o - 1];
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 优先检索", ["id", o]); this.cVp(o)) return !0
        }
        for (const t of e)
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 依次检索", ["id", t]); this.cVp(t)) return !0;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 开阔探测-副本探测跳转 所有id均未成功，回退到最后一个");
        this.cVp(e[e.length - 1], !0)
    }
    static dVp(e, o, t)
    {
        if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel()) return !1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 尝试提前开放探测跳转", ["detectionId", e], ["soundAreaType", o], ["preOpenId", t]);
        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(380);
        return r.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.AdventureGuideController.HandlePreOpenDetection(e, o, t)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r), !0
    }
    static y70(e)
    {
        var o = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
        return !!o && (ControllerHolder_1.ControllerHolder.WorldMapController.FocalMarkItem(o.ObjectType, e), !0)
    }
    static cVp(e; o = !1)
    {
        if (!e) return !1;
        var t = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(e);
        if (!t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 未找到副本探测数据", ["confId", e]), !1;
        var r = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(t);
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 副本探测数据", ["confId", e], ["isLock", t.IsLock], ["preOpenActive", r], ["dungeonId", t.Conf.DungeonId]), t.IsLock)
        {
            if (r) return this.dVp(t.Conf.Id, 0, t.Conf.PreOpenId);
            if (o)
            {
                const n = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(t.Conf.DungeonId);
                if (n) return this.y70(n.MarkId)
            }
            return !1
        }
        if (r) return this.dVp(t.Conf.Id, 0, t.Conf.PreOpenId);
        const n = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(t.Conf.DungeonId);
        if (!n) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 副本没有副本入口配置", ["dungeonId", t.Conf.DungeonId]), !1;
        if (!ModelManager_1.ModelManager.AdventureGuideModel.TryAdventureJumpByDungeon(t))
        {
            if (!o)
            {
                if (!ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(n.MarkId)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 副本入口标记未解锁", ["markId", n.MarkId]), !1;
                if (!ModelManager_1.ModelManager.MapModel.CheckTeleportUnlocked(n.MarkId)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 副本传送点未解锁", ["markId", n.MarkId]), !1
            }
            e = 2 !== t.Conf.Secondary ? Protocol_1.Aki.Protocol.r8n.sxu : Protocol_1.Aki.Protocol.r8n.Proto_SilentArea;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 请求副本探测", ["detectionType", e], ["dungeonId", t.Conf.DungeonId], ["confId", t.Conf.Id]), ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(e, [t.Conf.DungeonId], t.Conf.Id)
        }
        return !0
    }
    static uVp(e; o = !1)
    {
        if (!e) return !1;
        var t = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(e);
        if (!t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 未找到玩法探测数据", ["confId", e]), !1;
        var r = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(t);
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 玩法探测数据", ["confId", e], ["isLock", t.IsLock], ["preOpenActive", r], ["markId", t.Conf.MarkId]), t.IsLock) return r ? this.dVp(t.Conf.Id, 1, t.Conf.PreOpenId) : !!o && this.y70(t.Conf.MarkId);
        if (r) return this.dVp(t.Conf.Id, 1, t.Conf.PreOpenId);
        if (!ModelManager_1.ModelManager.AdventureGuideModel.TryAdventureJumpBySilent(t))
        {
            if (!o)
            {
                if (!ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(t.Conf.MarkId)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 玩法入口标记未解锁", ["markId", t.Conf.MarkId]), !1;
                if (!ModelManager_1.ModelManager.MapModel.CheckTeleportUnlocked(t.Conf.MarkId)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 玩法传送点未解锁", ["markId", t.Conf.MarkId]), !1
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "[RoleDevJump] 请求玩法探测", ["confId", t.Conf.Id], ["levelPlayList", t.Conf.LevelPlayList]), ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, t.Conf.LevelPlayList, t.Conf.Id)
        }
        return !0
    }
    static IsDungeonShowDouble(e)
    {
        var o = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetAdventureUpActivity(e);
        return !!(o && 0 < o.LeftUpCount) || !!ModelManager_1.ModelManager.ActivityRegressModel.IsHasDoubleDrop(e)
    }
    static GetDungeonTypesByItemDetection(e)
    {
        var o = new Set;
        t = ModelManager_1.ModelManager.AdventureGuideModel;
        r = ConfigManager_1.ConfigManager.RoleDevConfig;
        for (const a of e)
            if (!this.IsUnknownItem(a.ItemId))
            {
                var n = r.GetItemJumpGroupConfig(a.ItemId);
                if (n)
                {
                    var i = n.DetectionType;
                    for (const l of n.DetectionID)
                    {
                        let e = void 0;
                        1 === i ? e = t.GetSoundAreaDetectData(l)?.Conf?.Secondary : 2 === i && (e = t.GetSilentAreaDetectData(l)?.Conf?.Secondary), void 0 !== e && o.add(e)
                    }
                }
            } return [...o]
    }
}
exports.RoleDevelopUtil = RoleDevelopUtil;
//# sourceMappingURL=RoleDevelopUtil.js.map
