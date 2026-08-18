"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MarkGamePlayComponent = void 0;
const DynamicMapMark_1 = require("../../../../../Core/Define/Config/DynamicMapMark");
MapMark_1 = require("../../../../../Core/Define/Config/MapMark");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
MapComponent_1 = require("../../Base/MapComponent");
class MarkGamePlayComponent extends MapComponent_1.MapComponent
{
    constructor()
    {
        super(...arguments);
        this.MarkId = 0;
        this.MarkType = 0;
        this.MapId = 0;
        this.Gravity = 0;
        this.byy = 0;
        this.Pyy = void 0
    }
    get ComponentType()
    {
        return 10
    }
    set GamePlayState(e)
    {
        this.PropertyMap.set(0, e)
    }
    get GamePlayState()
    {
        return this.PropertyMap.tryGet(0, 0)
    }
    get IsFinish()
    {
        var e;
        t = this.Ayy();
        return 0 === t || !(e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(t)) || 0 < (e.RewardConfig?.CompleteRewardIds?.length ?? 0) || 0 === this.Dyy(t, e).length ? 2 === this.GamePlayState : this.IsAllRewardReceived
    }
    get IsHide()
    {
        return 3 === this.GamePlayState
    }
    get IsDisable()
    {
        return 0 === this.MarkId || ModelManager_1.ModelManager.MapModel.GetMarkExtraShowState(this.MarkId).ShowFlag === Protocol_1.Aki.Protocol.U5s.Proto_ShowDisable || this.IsHide
    }
    get IsTeleportLocked()
    {
        return 0 === this.MarkId || ModelManager_1.ModelManager.MapModel.IsTeleportLocked(this.MarkId)
    }
    get InGravityLayer()
    {
        return 0 !== this.MarkId && (0 === this.Gravity || this.Gravity === ModelManager_1.ModelManager.WorldMapModel.WorldMapGravity)
    }
    get CanShowGravityChildIcon()
    {
        return 0 !== this.MarkId && 0 !== this.Gravity && !this.InGravityLayer
    }
    UQu()
    {
        var e = this.ParentEntity.GetComponent(15)?.Config;
        if (e && (e instanceof MapMark_1.MapMark || e instanceof DynamicMapMark_1.DynamicMapMark) && 0 !== e.RelativeId) return e.RelativeId
    }
    Ulg()
    {
        var e = this.ParentEntity.GetComponent(15)?.Config;
        if (e && (e instanceof MapMark_1.MapMark || e instanceof DynamicMapMark_1.DynamicMapMark)) return e.RelativeDungeonId
    }
    Vgg()
    {
        var e = this.ParentEntity.GetComponent(15)?.Config;
        if (e && (e instanceof MapMark_1.MapMark || e instanceof DynamicMapMark_1.DynamicMapMark)) return e.RelativeType
    }
    Ayy()
    {
        var e = this.ParentEntity.GetComponent(15)?.Config;
        return !e || !(e instanceof MapMark_1.MapMark || e instanceof DynamicMapMark_1.DynamicMapMark) || 1 !== e.RelativeType ? 0 : e.RelativeId
    }
    Dyy(e, t)
    {
        return void 0 !== this.Pyy && this.byy === e || (this.Pyy = this.Uyy(e, t); this.byy = e);
        this.Pyy
    }
    Uyy(t, e)
    {
        var r = e.RewardConfig?.TreasureBoxIds?.flatMap(e => this.GetTreasureBoxRewardId(e) ?? []) ?? [];
        a = e.RewardConfig?.RewardNodeIds?.flatMap(e => this.GetNodeRewardId(t, e) ?? []) ?? [];
        return r.concat(a, e.RewardConfig?.CompleteRewardIds ?? [])
    }
    get GameplayRewardIdList()
    {
        var e;
        t = this.Ayy();
        return 0 !== t && (e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(t)) ? this.Dyy(t, e) : []
    }
    GetNodeRewardId(e, t)
    {
        e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayNodeConfig(e, t);
        if ("ChildQuest" === e?.Type) return e.RewardId
    }
    GetTreasureBoxRewardId(e)
    {
        e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e; this.MapId);
        if (e) return (0, IComponent_1.getComponent)(e.ComponentsData, "RewardComponent")?.RewardId
    }
    get GameplayCompleteRewardIds()
    {
        var e;
        return 1 === this.Vgg() && void 0 !== (e = this.UQu()) && 0 !== e && (e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(e)) ? e.RewardConfig?.CompleteRewardIds ?? [] : []
    }
    get GameplayDropPreviewItemList()
    {
        return ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemListByIdList(this.GameplayRewardIdList)
    }
    get ReceivedGameplayRewardIdList()
    {
        var e, t, r, a;
        if (1 !== this.Vgg()) return [];
        const i = this.UQu();
        return void 0 === i || !(a = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(i)) || void 0 === (r = this.Ulg()) ? [] : (e = (t = ModelManager_1.ModelManager.LevelPlayReportModel).GetLevelPlayRewardTreasureBoxIds(r, a.Id) ?? []; t = t.GetLevelPlayRewardNodeIds(r, a.Id) ?? []; r = e.flatMap(e => this.GetTreasureBoxRewardId(e) ?? []); a = t.flatMap(e => this.GetNodeRewardId(i, e) ?? []), r.concat(a))
    }
    get RewardNodeIds()
    {
        var e;
        return 1 === this.Vgg() && void 0 !== (e = this.UQu()) && (e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(e)) ? e.RewardConfig?.RewardNodeIds ?? [] : []
    }
    get RewardTreasureBoxIds()
    {
        var e = this.UQu();
        return void 0 !== e && 1 === this.Vgg() && (e = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(e)) ? e.RewardConfig?.TreasureBoxIds ?? [] : []
    }
    get ReceivedGameplayDropPreviewItemList()
    {
        return ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemListByIdList(this.ReceivedGameplayRewardIdList)
    }
    get IsAllRewardReceived()
    {
        var e, t, r, a, i;
        n = this.UQu();
        return void 0 !== n && void 0 !== (e = this.Ulg()) && !!(n = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(n)) && (t = this.RewardNodeIds; r = this.RewardTreasureBoxIds; a = (i = ModelManager_1.ModelManager.LevelPlayReportModel).GetLevelPlayRewardNodeIds(e, n.Id); i = i.GetLevelPlayRewardTreasureBoxIds(e, n.Id), a.length >= t.length) && i.length >= r.length
    }
}
exports.MarkGamePlayComponent = MarkGamePlayComponent;
//# sourceMappingURL=MarkGamePlayComponent.js.map
