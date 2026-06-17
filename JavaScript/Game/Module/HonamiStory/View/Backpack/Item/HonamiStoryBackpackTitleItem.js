"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryBackpackTitleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    HonamiStoryDefine_1 = require("../../../HonamiStoryDefine"),
    titleName = new Map([
        [1, "HonamiStory_WareHouse"],
        [2, "HonamiStory_BackPack"],
        [3, "HonamiStory_FallingPile"]
    ]),
    resourceMap = new Map([
        [1, "SP_TipsTitleIcon2"],
        [2, "SP_TipsTitleIcon1"],
        [3, "SP_TipsTitleIcon3"]
    ]);
class HonamiStoryBackpackTitleItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.Backpack = 1, this.Backpack = HonamiStoryDefine_1.HonamiBackpackTypeMap.get(e)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), titleName.get(this.Backpack));
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(resourceMap.get(this
            .Backpack)) ?? "";
        this.SetSpriteByPath(e, this.GetSprite(0), !1), this.Refresh()
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(this.Backpack),
            i = e.GetCapacity(),
            a = e.GetOccupy();
        1 === this.Backpack && 0 < e.GetOverflowCapacity() ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                2), "HonamiStory_OverflowCapacity", a, i) : this.GetText(2)
            ?.SetText(a + "/" + i)
    }
}
exports.HonamiStoryBackpackTitleItem = HonamiStoryBackpackTitleItem;
//# sourceMappingURL=HonamiStoryBackpackTitleItem.js.map
