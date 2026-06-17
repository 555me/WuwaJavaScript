"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonTaskItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    SyncGridProxyAbstract_1 = require("../../../../../Util/Grid/SyncGridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerSeasonTaskItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.H3e = void 0, this.OnClickToGet = () => {}, this.eHu = 0, this.rOe = () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.sIu = () => {
                this.OnClickToGet?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.sIu]
        ]
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.rOe)
    }
    Refresh(e) {
        var i, t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonTaskRewardConfig(e.Id);
        t && (i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.DropId), this.H3e
            .RefreshByData(i), i = StringUtils_1.StringUtils.Format("({0}/{1})", e.Current.toString(), e
                .Target.toString()), this.SetSpriteByPath(t.ShineIcon, this.GetSprite(3), !1), this
            .SetTextureByPath(t.Icon, this.GetTexture(4)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                0), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Desc), this.GetText(2)
            .SetText(i), this.GetText(9)
            .SetUIActive(1 === e.Status), this.GetButton(8)
            .RootUIComp.SetUIActive(0 === e.Status), this.GetItem(10)
            .SetUIActive(2 === e.Status), i = t.CycleId, this.eHu = i, LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(9), "WheelTower_SeasonTask_Doing"), 0 < i ? (this.GetTexture(5)
                .SetUIActive(!0), (e = ModelManager_1.ModelManager.WheelTowerModel
            .GetCycleEndRemainTime()) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9),
                    "WheelTower_SeasonTask_ResetTime", e)) : this.GetTexture(5)
            .SetUIActive(!1))
    }
    OnTick() {
        var e;
        this.eHu <= 0 || (void 0 === (e = ModelManager_1.ModelManager.WheelTowerModel.GetCycleEndRemainTime()) ?
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "WheelTower_SeasonTask_Doing") : LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(9), "WheelTower_SeasonTask_ResetTime", e))
    }
}
exports.WheelTowerSeasonTaskItem = WheelTowerSeasonTaskItem;
//# sourceMappingURL=WheelTowerSeasonTaskItem.js.map
