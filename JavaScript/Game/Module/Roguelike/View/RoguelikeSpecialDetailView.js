"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeSpecialDetailView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoguelikeSelectSpecialStarItem_1 = require("./RoguelikeSelectSpecialStarItem");
class RoguelikeSpecialDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.nPn = void 0, this.Usa = void 0, this.$be = void 0, this.zbe = () =>
            new RoguelikeSelectSpecialStarItem_1.RoguelikeSelectSpecialStarItem, this.sPn = () => {
                this.Hqe(this.nPn)
            }, this.Jvt = () => {
                this.CloseMe(this.Usa)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIButtonComponent],
            [8, UE.UINiagara],
            [9, UE.UINiagara]
        ], this.BtnBindInfo = [
            [7, this.Jvt]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 58,
            "RoguelikeSpecialDetailView无效输入") : (this.nPn = e[0], this.Usa = e[1], this.$be =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.zbe), this.Hqe(this.nPn))
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeDataUpdate, this.sPn)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeDataUpdate, this.sPn)
    }
    Hqe(e) {
        var i = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRoguelikeSpecialConfig(e.ConfigId);
        if (void 0 !== i) {
            const s = this.GetTexture(0);
            s.SetUIActive(!1), this.SetTextureByPath(i.Icon, s, void 0, () => {
                s.SetUIActive(!0)
            }), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Name);
            var t = ModelManager_1.ModelManager.RoguelikeModel?.GetDescModel(),
                r = 0 === t ? i.BriefDescribe : i.Describe,
                t = 0 === t ? i.BriefDescParam : i.DescParam,
                r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), r, ...t), LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(6), i.StoryDescribe), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(4), "RogueSpecialRemainTime", e.RestCount), this.GetText(4)
                    .SetUIActive(0 !== e.RestCount), i.ColorType),
                t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguelikeMiraclecreationColorConfig(r);
            this.GetUiNiagara(8)
                .ColorParameter.Get("Color")
                .Constant = UE.LinearColor.FromSRGBColor(UE.Color.FromHex(t.NiaColor)), this.GetUiNiagara(9)
                .ColorParameter.Get("Color")
                .Constant = UE.LinearColor.FromSRGBColor(UE.Color.FromHex(t.NiaNorColor)), this.Zbe(i.Level, i
                    .MaxLevel)
        }
    }
    Zbe(i, t) {
        var r = [];
        for (let e = 0; e < t; e++) {
            var s = i > e;
            r.push(s)
        }
        this.$be.RefreshByData(r)
    }
}
exports.RoguelikeSpecialDetailView = RoguelikeSpecialDetailView;
//# sourceMappingURL=RoguelikeSpecialDetailView.js.map
