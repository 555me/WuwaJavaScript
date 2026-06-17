"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityTagInfoHelpView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../Util/LguiUtil");
class ActivityTagInfoHelpView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Jwm = void 0, this.Zwm = void 0, this.GetExtraPopFrameType = i => 3
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Jwm = new ActivityTagInfoItem, this.Zwm = new ActivityTagInfoItem;
        var i = [];
        i.push(this.Jwm.CreateByActorAsync(this.GetItem(2)
            .GetOwner())), i.push(this.Zwm.CreateByActorAsync(this.GetItem(3)
            .GetOwner())), await Promise.all(i)
    }
    OnStart() {
        this.AU()
    }
    AU() {
        var [i, t] = this.OpenParam;
        if (i <= 0) this.GetItem(2)
            .SetUIActive(!1);
        else {
            var i = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTitleTags(i);
            if (!i.DescInTip) return void this.GetItem(2)
                .SetUIActive(!1);
            this.GetItem(2)
                .SetUIActive(!0), this.Jwm.SetView(i)
        }!(t <= 0) && (i = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTitleTags(t))
        .DescInTip ? (this.GetItem(3)
                .SetUIActive(!0), this.Zwm.SetView(i)) : this.GetItem(3)
            .SetUIActive(!1)
    }
}
exports.ActivityTagInfoHelpView = ActivityTagInfoHelpView;
class ActivityTagInfoItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    SetView(i) {
        this.GetSprite(0)
            .SetUIActive(!!i.DescInTip), this.GetText(1)
            .SetUIActive(!!i.DescInTip), this.GetText(2)
            .SetUIActive(!!i.DescInTip), i.DescInTip && (this.SetSpriteByPath(i.TogIcon, this.GetSprite(0), !1),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.TagName), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(2), i.DescInTip))
    }
}
//# sourceMappingURL=ActivityTagInfoHelpView.js.map
