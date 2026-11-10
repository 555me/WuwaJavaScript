"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantConfig = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
AccessPathById_1 = require("../../../Core/Define/ConfigQuery/AccessPathById");
ConditionGroupById_1 = require("../../../Core/Define/ConfigQuery/ConditionGroupById");
GiantAnimationRegisterById_1 = require("../../../Core/Define/ConfigQuery/GiantAnimationRegisterById");
GiantDeliveryRewardById_1 = require("../../../Core/Define/ConfigQuery/GiantDeliveryRewardById");
GiantEntrustAll_1 = require("../../../Core/Define/ConfigQuery/GiantEntrustAll");
GiantItemAccessAll_1 = require("../../../Core/Define/ConfigQuery/GiantItemAccessAll");
GiantItemById_1 = require("../../../Core/Define/ConfigQuery/GiantItemById");
GiantLevelUnlockById_1 = require("../../../Core/Define/ConfigQuery/GiantLevelUnlockById");
GiantTotalProgressAll_1 = require("../../../Core/Define/ConfigQuery/GiantTotalProgressAll");
MapMarkByMarkId_1 = require("../../../Core/Define/ConfigQuery/MapMarkByMarkId");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
ModelManager_1 = require("../../Manager/ModelManager");
GiantDefine_1 = require("./GiantDefine");
SETTING_DA_PATH = "/Game/Aki/Data/Gameplay/Giant/DA_GiantSystem.DA_GiantSystem";
class GiantConfig
{
    static get Setting()
    {
        if (GiantConfig.kKm) return GiantConfig.kKm;
        Log_1.Log.CheckError() && Log_1.Log.Error("Giant", 19, "[GiantConfig] SettingDataAsset is undefined")
    }
    static async LoadSettingData()
    {
        if (!GiantConfig.kKm?.IsValid())
        {
            const i = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_GiantSystem_C", () =>
            {
                ResourceSystem_1.ResourceSystem.LoadAsync(SETTING_DA_PATH, UE.BP_GiantSystem_C; t =>
                {
                    i.SetResult(t)
                })
            });
            GiantConfig.kKm = await i.Promise, GiantConfig.kKm?.IsValid() || Log_1.Log.CheckError() && Log_1.Log.Error("Giant", 19, "[GiantConfig] Load Setting Failed", ["Path", SETTING_DA_PATH])
        }
        return GiantConfig.kKm
    }
    static ClearSettingData()
    {
        GiantConfig.kKm = void 0
    }
    static iqy(t)
    {
        if (void 0 !== t && !StringUtils_1.StringUtils.IsNothing(t)) return t
    }
    static GetGiantWorldInstanceId()
    {
        return GiantDefine_1.GiantDefine.GiantWorldInstanceId
    }
    static GetHelpGroupId()
    {
        return GiantConfig.Setting?.HelpId ?? 0
    }
    static GetGiantBodyActorClassPath()
    {
        return GiantConfig.iqy(GiantConfig.Setting?.GiantActorClass?.ToAssetPathName())
    }
    static GetGiantBodyTransform()
    {
        return GiantConfig.Setting?.GiantActorTransform
    }
    static GetRestLoopAnimSwitchTimeSeconds()
    {
        var t = GiantConfig.Setting?.RestLoopAnimSwitchTime;
        if (!(void 0 === t || t <= 0)) return t
    }
    static GetSpecialBaseIdleKey(t)
    {
        t = (GiantConfig.Setting?.SpecialBaseIdles)?.Get(t);
        if (void 0 !== t)
        {
            t = t.toString();
            if (!StringUtils_1.StringUtils.IsNothing(t) && "None" !== t) return t
        }
    }
    static GetGiantAnimation(t)
    {
        var i = GiantAnimationRegisterById_1.configGiantAnimationRegisterById.GetConfig(t);
        if (i) return JSON.parse(i.AnimData);
        Log_1.Log.CheckError() && Log_1.Log.Error("Giant", 19, "[GiantConfig] GetGiantAnimation Failed", ["id", t])
    }
    static GetDeliveryReward(t)
    {
        return GiantDeliveryRewardById_1.configGiantDeliveryRewardById.GetConfig(t)
    }
    static GetItemQuality(t)
    {
        return GiantItemById_1.configGiantItemById.GetConfig(t)?.Quality ?? 0
    }
    static ResolveLocalTextOrKey(t)
    {
        var i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t);
        return StringUtils_1.StringUtils.IsEmpty(i) ? t : i
    }
    static GetItemStableValue(t)
    {
        return GiantItemById_1.configGiantItemById.GetConfig(t)?.AddStableValue ?? 0
    }
    static GetEcoItemIds(t)
    {
        return GiantConfig.GetDeliveryReward(t)?.ItemIds ?? []
    }
    static GetMaxDeliveryCount(t)
    {
        return GiantConfig.GetDeliveryReward(t)?.MaxDeliveryCount ?? 0
    }
    static GetEcoGoals(t)
    {
        return GiantConfig.GetDeliveryReward(t)?.Goal ?? []
    }
    static GetMaxStableValue(t)
    {
        return GiantConfig.GetDeliveryReward(t)?.MaxStableValue ?? 0
    }
    static GetEcoLevelByValue(t, i)
    {
        var e = GiantConfig.GetEcoGoals(t);
        for (let t = 0; t < e.length; t++)
            if (i < e[t]) return t + 1;
        return e.length + 1
    }
    static CanEcoLevelUp(t)
    {
        var i = ModelManager_1.ModelManager.GiantModel;
        e = ModelManager_1.ModelManager.InventoryModel;
        if (i.GetEcoStatus(t) === Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue) return !1;
        var n = i.GetStableValue(t);
        let a = n;
        for (const r of GiantConfig.GetEcoItemIds(t)) i.GetItemLocked(r) || (a += GiantConfig.GetItemStableValue(r) * e.GetItemCountByConfigId(r));
        return GiantConfig.GetEcoLevelByValue(t, a) > GiantConfig.GetEcoLevelByValue(t, n)
    }
    static HasNewAccessForEco(t)
    {
        const i = ModelManager_1.ModelManager.GiantModel;
        return i.GetEcoStatus(t) !== Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue && GiantConfig.GetEcoItemAccessList(t).some(t => i.HasNewAccess(t.Id))
    }
    static HasReachedUninteractedNode()
    {
        const i = ModelManager_1.ModelManager.GiantModel;
        e = i.GetTotalStableValue();
        return GiantConfig.GetTotalNodes().some(t => e >= t.Goal && !i.IsNodeInteracted(t.Id))
    }
    static HasUnreadActivatedNode()
    {
        const i = ModelManager_1.ModelManager.GiantModel;
        return GiantConfig.GetTotalNodes().some(t => i.IsNodeInteracted(t.Id) && !i.IsInteractNodeRead(t.Id))
    }
    static HasClaimableNode()
    {
        const i = ModelManager_1.ModelManager.GiantModel;
        e = i.GetTotalStableValue();
        return GiantConfig.GetTotalNodes().some(t => 0 < t.DropId && !i.GetRewardGot(t.Id) && e >= t.Goal && i.IsNodeInteracted(t.Id))
    }
    static IsActivityAllFinished()
    {
        const i = ModelManager_1.ModelManager.GiantModel;
        return void 0 !== i && !![Protocol_1.Aki.Protocol.Eby.Proto_Fire, Protocol_1.Aki.Protocol.Eby.Proto_Water, Protocol_1.Aki.Protocol.Eby.Proto_Wood].every(t => i.GetEcoStatus(t) === Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue) && GiantConfig.GetTotalNodes().every(t => t.DropId <= 0 || i.GetRewardGot(t.Id))
    }
    static GetEcoUnlockConditionGroupId(t)
    {
        return GiantConfig.GetDeliveryReward(t)?.UnlockCondition ?? 0
    }
    static GetEcoItemAccessList(i)
    {
        return (GiantItemAccessAll_1.configGiantItemAccessAll.GetConfigList() ?? []).filter(t => t.EcoType === i).sort((t, i) => i.SortIndex - t.SortIndex || i.Id - t.Id)
    }
    static GetEcoItemAccessGroups(t)
    {
        var i = new Map;
        for (const o of GiantConfig.GetEcoItemAccessList(t))
        {
            var e = 0 < o.DisplayGroup ? "g" + o.DisplayGroup : "s" + o.Id;
            n = i.get(e);
            void 0 === n ? i.set(e, [o]) : n.push(o)
        }
        const a = t => t.reduce((t, i) => Math.max(t, i.SortIndex), Number.NEGATIVE_INFINITY);
        r = t => t.reduce((t, i) => Math.max(t, i.Id), 0);
        return [...i.values()].sort((t, i) => a(i) - a(t) || r(i) - r(t))
    }
    static GetAccessUnlockHintText(i)
    {
        var t = (GiantItemAccessAll_1.configGiantItemAccessAll.GetConfigList()?.find(t => t.AccessPathId === i))?.UnlockCondition ?? 0;
        return t <= 0 ? "" : GiantConfig.ResolveLocalTextOrKey(ConditionGroupById_1.configConditionGroupById.GetConfig(t)?.HintText ?? "")
    }
    static GetEcoLockHintText(t)
    {
        t = GiantConfig.GetEcoUnlockConditionGroupId(t);
        return t <= 0 ? "" : GiantConfig.ResolveLocalTextOrKey(ConditionGroupById_1.configConditionGroupById.GetConfig(t)?.HintText ?? "")
    }
    static GetAccessHasSkip(t)
    {
        return 2 === AccessPathById_1.configAccessPathById.GetConfig(t)?.Type
    }
    static GetLevelUnlock(t, i)
    {
        return GiantLevelUnlockById_1.configGiantLevelUnlockById.GetConfig(10 * t + i)
    }
    static GetSilhouetteNarrative(t, i)
    {
        t = GiantConfig.GetLevelUnlock(t, Math.max(1, i))?.NodeUnlockDesc;
        return StringUtils_1.StringUtils.IsEmpty(t) ? "" : GiantConfig.ResolveLocalTextOrKey(t)
    }
    static GetTotalNodes()
    {
        return [...GiantTotalProgressAll_1.configGiantTotalProgressAll.GetConfigList() ?? []].sort((t, i) => t.Id - i.Id)
    }
    static GetNodeAttitudeText(t)
    {
        t = GiantConfig.GetTotalNodes()[t]?.AttitudeDesc;
        return StringUtils_1.StringUtils.IsEmpty(t) ? "" : GiantConfig.ResolveLocalTextOrKey(t)
    }
    static GetNodeAssistText(t)
    {
        t = GiantConfig.GetTotalNodes()[t]?.AssistDesc;
        return StringUtils_1.StringUtils.IsEmpty(t) ? "" : GiantConfig.ResolveLocalTextOrKey(t)
    }
    static GetNodeInitAttitudeText()
    {
        var t = GiantConfig.cdS(GiantConfig.Setting?.TextKeyGiantTotalNodeAttitude0);
        return StringUtils_1.StringUtils.IsEmpty(t) ? "" : GiantConfig.ResolveLocalTextOrKey(t)
    }
    static GetNodeInitAssistText()
    {
        var t = GiantConfig.cdS(GiantConfig.Setting?.TextKeyGiantTotalNodeAssist0);
        return StringUtils_1.StringUtils.IsEmpty(t) ? "" : GiantConfig.ResolveLocalTextOrKey(t)
    }
    static GetNodeAttitudeTipsTextByStage(t)
    {
        t = GiantConfig.cdS(GiantConfig.Setting?.TipsKeyGiantNodeAttitudeByStage?.Get(t));
        return StringUtils_1.StringUtils.IsEmpty(t) ? "" : GiantConfig.ResolveLocalTextOrKey(t)
    }
    static GetTotalNodeGoals()
    {
        return GiantConfig.GetTotalNodes().map(t => t.Goal)
    }
    static GetPicWeight(t, i)
    {
        return GiantConfig.GetLevelUnlock(t, Math.max(1, i))?.PicWeight ?? 0
    }
    static GetMainViewPicSwitchIntervalMs()
    {
        return GiantConfig.Setting?.MainViewPicSwitchInterval ?? 0
    }
    static GetInteractMarkId()
    {
        return GiantConfig.Setting?.InteractMarkId ?? 0
    }
    static GetMarkTypeByMarkId(t)
    {
        return MapMarkByMarkId_1.configMapMarkByMarkId.GetConfig(t)?.ObjectType ?? 0
    }
    static ysS()
    {
        return GiantEntrustAll_1.configGiantEntrustAll.GetConfigList()?.[0]
    }
    static GetCommissionQuestId()
    {
        return GiantConfig.ysS()?.QuestId ?? 0
    }
    static GetCommissionUnlockConditionGroupId()
    {
        return GiantConfig.ysS()?.UnlockCondition ?? 0
    }
    static GetCommissionRewardItemId()
    {
        return GiantConfig.ysS()?.ItemId ?? 0
    }
    static GetCommissionRewardItemId2()
    {
        return GiantConfig.ysS()?.ItemId2 ?? 0
    }
    static GetCommissionProgressText()
    {
        var t;
        i = GiantConfig.ysS();
        return void 0 === i || StringUtils_1.StringUtils.IsEmpty(i.EntrustDesc) ? "" : (t = GiantConfig.ResolveLocalTextOrKey(i.EntrustDesc), StringUtils_1.StringUtils.Format(t, i.AddValue.toString()))
    }
    static cdS(t)
    {
        return void 0 === t || (t = t.toString(), StringUtils_1.StringUtils.IsNothing(t)) || "None" === t ? "" : t
    }
    static GetTipsKeyPreMainlineWholeLock()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TipsKeyPreMainlineWholeLock)
    }
    static GetTipsKeyHighQualityLock()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TipsKeyHighQualityLock)
    }
    static GetTipsKeyNoDeliverableItem()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TipsKeyNoDeliverableItem)
    }
    static GetTipsKeyEcoMaxLevel()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TipsKeyEcoMaxLevel)
    }
    static GetTipsKeyNodeLockedInteract()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TipsKeyNodeLockedInteract)
    }
    static GetTipsKeyNodePendingActivate()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TipsKeyNodePendingActivate)
    }
    static GetTextKeyRewardTitleUpgrade()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TextKeyRewardTitleUpgrade)
    }
    static GetTextKeyRewardTitleOffering()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TextKeyRewardTitleOffering)
    }
    static GetRewardTitleOfferingText(t)
    {
        var i = GiantConfig.ResolveLocalTextOrKey(GiantConfig.GetTextKeyRewardTitleOffering());
        t = GiantConfig.GetDeliveryReward(t)?.MaxLevelCost ?? 0;
        return StringUtils_1.StringUtils.Format(i, t.toString())
    }
    static GetTextKeyTraitTitleUpgrade()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TextKeyTraitTitleUpgrade)
    }
    static GetTextKeyTraitTitleMax()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TextKeyTraitTitleMax)
    }
    static GetTextKeyGoBtnNormal()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TextKeyGoBtnNormal)
    }
    static GetTextKeyGoBtnActive()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TextKeyGoBtnActive)
    }
    static GetTextKeyCollectAutoSelect()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TextKeyCollectAutoSelect)
    }
    static GetTextKeyCollectClearSelect()
    {
        return GiantConfig.cdS(GiantConfig.Setting?.TextKeyCollectClearSelect)
    }
}(exports.GiantConfig = GiantConfig).kKm = void 0;
//# sourceMappingURL=GiantConfig.js.map
