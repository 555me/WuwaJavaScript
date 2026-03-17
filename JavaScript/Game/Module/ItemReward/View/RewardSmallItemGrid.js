"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RewardSmallItemGrid = void 0;
const CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class RewardSmallItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    constructor() {
        super(...arguments), this.fGt = void 0, this.xVu = e => {
            this.fGt && this.fGt.UniqueId === e && this.c4e(this.fGt)
        }
    }
    OnStart() {
        this.SetUseFixedAsync(!0)
    }
    OnAddEvents() {
        super.OnAddEvents(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange, this.xVu)
    }
    OnRemoveEvents() {
        super.OnRemoveEvents(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange, this.xVu)
    }
    OnRefresh(e, t, o) {
        this.c4e(e)
    }
    c4e(e) {
        var t = (this.fGt = e).GetConfig(),
            o = e.ConfigId;
        let a = void 0,
            r = void 0,
            i = void 0;
        switch (e.GetDropItemType()) {
            case 1:
                a = "Reward_Tag_Extra", r = CommonParamById_1.configCommonParamById.GetStringConfig("Reward_Tag_Extra_Bg_Color"), i = CommonParamById_1.configCommonParamById.GetStringConfig("Reward_Tag_Extra_Text_Color");
                break;
            case 2:
                a = "Reward_Tag_Magnification", r = CommonParamById_1.configCommonParamById.GetStringConfig("Reward_Tag_Magnification_Bg_Color"), i = CommonParamById_1.configCommonParamById.GetStringConfig("Reward_Tag_Magnification_Text_Color")
        }
        let n = !0;
        switch (t.ItemDataType) {
            case 1: {
                var m = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(o);
                const d = {
                    Data: e,
                    Type: 2,
                    ItemConfigId: o,
                    BottomTextId: m.Name,
                    QualityId: m.QualityId,
                    TopRightTextId: a,
                    TopRightTextBgColor: r,
                    TopRightTextColor: i
                };
                return void this.Apply(d)
            }
            case 3: {
                if (0 !== ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(o).ParentMonsterId) break;
                var m = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(e.UniqueId),
                    s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(e.UniqueId);
                const d = {
                    Data: e,
                    Type: 3,
                    ItemConfigId: s.GetConfigId(!0),
                    QualityId: s.GetQuality(),
                    TopRightTextId: a,
                    TopRightTextBgColor: r,
                    TopRightTextColor: i,
                    FetterGroupId: s.GetFetterGroupId(),
                    IsPhantomLock: m.GetIsLock(),
                    IsPhantomDeprecate: m.GetIsDeprecated()
                };
                return void this.Apply(d)
            }
            case 21:
                n = !1
        }
        const d = {
            Data: e,
            Type: 4,
            ItemConfigId: o,
            BottomText: n ? "x" + e.Count : "",
            TopRightTextId: a,
            TopRightTextBgColor: r,
            TopRightTextColor: i
        };
        this.Apply(d)
    }
}
exports.RewardSmallItemGrid = RewardSmallItemGrid;
//# sourceMappingURL=RewardSmallItemGrid.js.map