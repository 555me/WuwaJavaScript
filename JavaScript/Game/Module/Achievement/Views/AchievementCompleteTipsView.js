"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AchievementCompleteTipsView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    AchievementCompleteTipsStarItem_1 = require("./AchievementCompleteTipsStarItem"),
    CLOSE_TIME = 4e3,
    CLOSE_LESS_TIME = 1500;
class AchievementCompleteTipsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.$be = void 0, this.Ybe = 0, this.lhg = !0, this.vNi = !1, this.zbe = () =>
            new AchievementCompleteTipsStarItem_1.AchievementCompleteTipsStarItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        var e, t = this.OpenParam;
        void 0 !== t && (this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.zbe),
            e = t.GetGroupId(), e = ModelManager_1.ModelManager.AchievementModel.GetAchievementGroupData(e),
            StringUtils_1.StringUtils.IsEmpty(e.GetTexture()) || this.SetTextureByPath(e.GetTexture(), this
                .GetTexture(0)), this.GetText(1)
            .SetText(t.GetTitle()), this.Zbe(t))
    }
    OnBeforeShow() {
        this.Ybe < CLOSE_LESS_TIME && !this.lhg && (this.Ybe = 0, this.UiViewSequence.PlaySequence("Start")),
            this.lhg = !1
    }
    OnTick(e) {
        this.vNi || (this.Ybe += e, this.Ybe >= CLOSE_TIME && (this.vNi = !0, this.CloseMe()))
    }
    Zbe(e) {
        var t = [],
            i = e.GetMaxStar(),
            s = e.GetAchievementConfigStar();
        for (let e = 0; e < i; e++) {
            var r = s > e;
            t.push(r)
        }
        this.$be.RefreshByData(t)
    }
}
exports.AchievementCompleteTipsView = AchievementCompleteTipsView;
//# sourceMappingURL=AchievementCompleteTipsView.js.map
