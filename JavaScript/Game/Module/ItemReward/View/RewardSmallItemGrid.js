"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RewardSmallItemGrid = void 0;
const Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
LoopScrollSmallItemGrid_1 = require("../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class RewardSmallItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{
    constructor()
    {
        super(...arguments);
        this.fGt = void 0;
        this.xVu = e =>
        {
            this.fGt && this.fGt.UniqueId === e && this.c4e(this.fGt)
        }
    }
    OnStart()
    {
        this.SetUseFixedAsync(!0)
    }
    OnAddEvents()
    {
        super.OnAddEvents(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange; this.xVu)
    }
    OnRemoveEvents()
    {
        super.OnRemoveEvents(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange; this.xVu)
    }
    OnRefresh(e, o, t)
    {
        this.c4e(e)
    }
    c4e(e)
    {
        var o = (this.fGt = e).GetConfig();
        t = e.ConfigId;
        let a = void 0;
        r = void 0;
        i = void 0;
        n = !1;
        switch (e.GetDropItemType())
        {
            case 1:
                ModelManager_1.ModelManager.DailyActivityModel.ShouldShowLivenessRewardDoubleTag(t) ? n = !0 : (a = "Reward_Tag_Extra"; r = CommonParamById_1.configCommonParamById.GetStringConfig("Reward_Tag_Extra_Bg_Color"); i = CommonParamById_1.configCommonParamById.GetStringConfig("Reward_Tag_Extra_Text_Color"));
                break;
            case 2:
                a = "Reward_Tag_Magnification";
                r = CommonParamById_1.configCommonParamById.GetStringConfig("Reward_Tag_Magnification_Bg_Color");
                i = CommonParamById_1.configCommonParamById.GetStringConfig("Reward_Tag_Magnification_Text_Color")
        }
        let s = !0;
        switch (o.ItemDataType)
        {
            case 1:
            {
                var m = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
                const l = {
                    Data: e,
                    Type: 2,
                    ItemConfigId: t,
                    BottomTextId: m.Name,
                    QualityId: m.QualityId,
                    TopRightTextId: a,
                    TopRightTextBgColor: r,
                    TopRightTextColor: i,
                    IsDoubleRewardVisible: n
                };
                return void this.Apply(l)
            }
            case 3:
            {
                if (0 !== ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(t).ParentMonsterId) break;
                var m = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(e.UniqueId);
                d = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(e.UniqueId);
                if (!m || !d)
                {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 奖励声骸本地记录缺失，降级展示", ["uniqueId", e.UniqueId], ["configId", t], ["count", e.Count]);
                    break
                }
                const l = {
                    Data: e,
                    Type: 3,
                    ItemConfigId: d.GetConfigId(!0),
                    QualityId: d.GetQuality(),
                    TopRightTextId: a,
                    TopRightTextBgColor: r,
                    TopRightTextColor: i,
                    FetterGroupId: d.GetFetterGroupId(),
                    IsPhantomLock: m.GetIsLock(),
                    IsPhantomDeprecate: m.GetIsDeprecated(),
                    IsDoubleRewardVisible: n,
                    BottomText: 1 < e.Count ? "x" + e.Count : void 0
                };
                return void this.Apply(l)
            }
            case 21:
            case 28:
            case 27:
            case 29:
                s = !1
        }
        const l = {
            Data: e,
            Type: 4,
            ItemConfigId: t,
            BottomText: s ? "x" + e.Count : "",
            RoleDevelopStateTagType: e.GetRoleDevelopStateTagType(),
            TopRightTextId: a,
            TopRightTextBgColor: r,
            TopRightTextColor: i,
            IsDoubleRewardVisible: n,
            IsTimeFlagVisible: e.GetShowTimeFlag()
        };
        this.Apply(l)
    }
}
exports.RewardSmallItemGrid = RewardSmallItemGrid;
//# sourceMappingURL=RewardSmallItemGrid.js.map
