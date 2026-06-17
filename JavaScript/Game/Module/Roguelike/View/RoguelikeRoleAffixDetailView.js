"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeRoleAffixDetailView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringBuilder_1 = require("../../../../Core/Utils/StringBuilder"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoguelikeRoleAffixDetailToggle_1 = require("./Item/RoguelikeRoleAffixDetailToggle");
class RoguelikeRoleAffixDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.w2C = void 0, this.lqe = void 0, this.xS1 = void 0, this.US1 = i => {
            this.xS1?.SelectGridProxy(i), this.RefreshDetail()
        }, this.Bqe = () => {
            var i = new RoguelikeRoleAffixDetailToggle_1.RoguelikeRoleAffixDetailToggle;
            return i.OnSelectCallback = this.US1, i
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIHorizontalLayout],
            [6, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.OpenParam;
        void 0 !== i && (this.w2C = i, this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe
            .SetCloseCallBack(() => {
                this.CloseMe()
            }), this.xS1 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.Bqe),
            await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.xS1.RefreshByDataAsync(this.w2C.AffixIds)]), this.xS1.SelectGridProxy(
                this.w2C.Index ?? 0), this.RefreshDetail())
    }
    RefreshDetail() {
        var i = this.xS1.GetSelectedGridIndex();
        if (!(i < 0)) {
            i = this.w2C.AffixIds[i], i = ConfigManager_1.ConfigManager.RoguelikeConfig
                .GetRogueCharacterBuffConfig(i);
            if (i) {
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.AffixTitle), LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(3), i.AffixDesc, ...i.AffixDescParam);
                var e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RogueCharacterBuff_Type"),
                    t = new StringBuilder_1.StringBuilder;
                for (const s of i.AffixTypeList) {
                    var r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s);
                    t.Append(StringUtils_1.StringUtils.Format(e, r))
                }
                0 < i.AffixTypeList.length ? (this.GetText(6)
                        .ShowTextNew(t.ToString()), this.GetText(6)
                        .SetUIActive(!0)) : this.GetText(6)
                    .SetUIActive(!1), this.SetSpriteByPath(i.AffixIcon, this.GetSprite(1), !1)
            }
        }
    }
}
exports.RoguelikeRoleAffixDetailView = RoguelikeRoleAffixDetailView;
//# sourceMappingURL=RoguelikeRoleAffixDetailView.js.map
