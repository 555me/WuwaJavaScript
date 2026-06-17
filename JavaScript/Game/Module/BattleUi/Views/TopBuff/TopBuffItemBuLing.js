"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TopBuffItemBuLing = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    TopBuffItem_1 = require("./TopBuffItem"),
    HIDE_ANIM_TIME = 500,
    iconList = ["T_BulingBuffBlueNor", "T_BulingBuffBlueA", "T_BulingBuffOrangeNor", "T_BulingBuffOrangeA"];
class TopBuffItemBuLing extends TopBuffItem_1.TopBuffItem {
    constructor() {
        super(...arguments), this.ATm = 0, this.DTm = 0, this._ii = 0, this.ETm = -1, this.Cdt = 0, this.UTm = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    OnStart() {
        this.InitTweenAnim(1), this.InitTweenAnim(2), this.InitTweenAnim(3), this.InitTweenAnim(4), this
            .InitTweenAnim(5), this.InitTweenAnim(6), this.GetItem(8)
            .SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!1)
    }
    Refresh(s, t, i, e = !1) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "卜灵能量条图标变化", ["oldId", this.DTm], ["newId", s],
            ["old", this._ii], ["new", t], ["usedType", i]), this.DTm !== s && (0 === s ? 1 === this._ii ?
            1 === i ? this.PlayTweenAnimOnly(4) : 2 === i && this.PlayTweenAnimOnly(3) : this
            .PlayTweenAnimOnly(5) : (0 === this.DTm && this.PlayTweenAnimOnly(1), this.GetItem(8)
                .SetUIActive(1 === s), this.GetItem(7)
                .SetUIActive(2 === s)), this.DTm = s), this._ii !== t && (1 !== this._ii && 1 === t ? (this
            .StopTweenAnim(6), this.PlayTweenAnim(2)) : 1 === this._ii && 1 !== t && (this
            .StopTweenAnim(2), this.PlayTweenAnim(6)), this._ii = t), 0 === s ? 0 === this.UTm && (e ? this
            .UTm = Time_1.Time.Now + HIDE_ANIM_TIME : this.SetVisible(1, !1)) : (this.UTm = 0, this
            .SetVisible(1, !0), this.ATm !== (i = 2 * (s - 1) + (1 === t ? 1 : 0)) && (this.ATm = i, e =
                iconList[i]) && (s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), this
                .SetIcon(s)))
    }
    SetIcon(s) {
        this.GetTexture(0)
            .SetUIActive(!1), s && (this.Cdt = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.Texture, s => {
                var t;
                this.Cdt = ResourceSystem_1.ResourceSystem.InvalidId, s && (t = this.GetTexture(0)) && (
                    t.SetUIActive(!0), t.SetTexture(s))
            }, 103))
    }
    OnBeforeDestroyImplement() {
        super.OnBeforeDestroyImplement(), this.Cdt !== ResourceSystem_1.ResourceSystem.InvalidId && (
            ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Cdt), this.Cdt = ResourceSystem_1
            .ResourceSystem.InvalidId)
    }
    PlayTweenAnimOnly(s) {
        0 <= this.ETm && this.StopTweenAnim(this.ETm), this.ETm = s, this.PlayTweenAnim(s)
    }
    TickHiding(s) {
        this.UTm <= 0 || this.UTm > Time_1.Time.Now || (this.SetVisible(1, !1), this.UTm = 0)
    }
}
exports.TopBuffItemBuLing = TopBuffItemBuLing;
//# sourceMappingURL=TopBuffItemBuLing.js.map
