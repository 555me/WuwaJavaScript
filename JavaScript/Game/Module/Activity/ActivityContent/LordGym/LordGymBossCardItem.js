"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymBossCardItem = void 0;
const UE = require("ue"),
    MonsterInfoById_1 = require("../../../../../Core/Define/ConfigQuery/MonsterInfoById"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    AutoAttachItem_1 = require("../../../AutoAttach/AutoAttachItem"),
    LordGymLordStarItem_1 = require("../../../LordGym/View/LordGymLordStarItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class LordGymBossCardItem extends AutoAttachItem_1.AutoAttachItem {
    constructor() {
        super(...arguments), this.$be = void 0, this.hhd = [], this.q6e = void 0, this.zbe = () =>
            new LordGymLordStarItem_1.LordGymLordStarItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    BindOnSelected(e) {
        this.q6e = e
    }
    OnSelect() {
        this.q6e && this.q6e(this.GetCurrentShowItemIndex())
    }
    OnUnSelect() {}
    OnMoveItem() {}
    OnRefreshItem(e) {
        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e);
        if (e) {
            var t = e.LordGymList;
            if (t && 0 !== t.length) {
                e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(t[0]);
                if (e) {
                    e = e.MonsterList;
                    if (e && 0 !== e.length) {
                        e = MonsterInfoById_1.configMonsterInfoById.GetConfig(e[0]);
                        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Name), this.SetTextureByPath(e
                            .BigIcon, this.GetTexture(1)), this.hhd.length = t.length;
                        for (let e = 0; e < this.hhd.length; e++) this.hhd[e] = ModelManager_1.ModelManager
                            .LordGymModel.GetLordGymIsFinish(t[e]);
                        this.$be || (this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3),
                            this.zbe)), this.$be.RefreshByData(this.hhd)
                    }
                }
            }
        }
    }
}
exports.LordGymBossCardItem = LordGymBossCardItem;
//# sourceMappingURL=LordGymBossCardItem.js.map
