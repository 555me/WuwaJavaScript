"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksData = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    prevStep = [0, 0, 1, 1, 2],
    nextStep = [1, 2, 4, 4],
    BUBBLE_DRINK_LIKE = "Dialog_{0}_Like0{1}",
    BUBBLE_DRINK_DISLIKE = "Dialog_{0}_Dislike0{1}";
class DrinksData {
    constructor() {
        this.CurStep = 0, this.Data = void 0, this.RoleId = 0, this.RequireId = 0, this.FlavorValue = [0, 0, 0],
            this.RandomSort = [], this.SelectedEndMap = new Map([
                [0, !1],
                [1, !1],
                [2, !1],
                [4, !1]
            ])
    }
    Init(t, i) {
        this.CurStep = 0, this.RoleId = t, this.Data = {
            RequireId: 0,
            DrinkBase: [0, 0],
            Ornament: 0
        };
        for (var [e] of this.SelectedEndMap) this.SelectedEndMap.set(e, !1);
        this.FlavorValue = [0, 0, 0], i ? this.RequireId = i : (i = ConfigManager_1.ConfigManager.DrinksConfig
                .GetRequireListByRole(t), t = MathUtils_1.MathUtils.GetRandomItem([...i]), this.RequireId = t.Id),
            this.Data.RequireId = this.RequireId, this.h3g()
    }
    GetCurData() {
        return this.Data
    }
    UpdateFlavorValue() {
        var t, i, e, r, s, a, h = [0, 0, 0],
            n = ModelManager_1.ModelManager.DrinksModel.GetCurStep();
        if (0 < n)
            for ([t, i] of ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(this.Data.DrinkBase[0])
                .Flavor) h[t] += i;
        if (1 < n)
            for ([e, r] of ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(this.Data.DrinkBase[1])
                .Flavor) h[e] += r;
        if (this.Data.Batching && 2 < n)
            for (const o of this.Data.Batching)
                for ([s, a] of ConfigManager_1.ConfigManager.DrinksConfig.GetBatching(o)
                    .Flavor) h[s] += a;
        for (let t = 0; t < 3; t++) this.FlavorValue[t] = h[t];
        return this.FlavorValue
    }
    GetFlavorValue() {
        return this.FlavorValue
    }
    GetRequireId() {
        return this.RequireId
    }
    GetRequireConfig() {
        return ConfigManager_1.ConfigManager.DrinksConfig.GetRequireList(this.RequireId)
    }
    GetCurFlavor(t = !1) {
        var i, e, r, s, a, h, n = [0, 0, 0];
        if ((this.SelectedEndMap.get(0) || t) && 0 !== this.Data.DrinkBase[0])
            for ([i, e] of ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(this.Data.DrinkBase[0])
                .Flavor) n[i] = n[i] + e;
        if ((this.SelectedEndMap.get(1) || t) && 0 !== this.Data.DrinkBase[1])
            for ([r, s] of ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(this.Data.DrinkBase[1])
                .Flavor) n[r] = n[r] + s;
        if ((this.SelectedEndMap.get(2) || t) && this.Data.Batching)
            for (const o of this.Data.Batching)
                for ([a, h] of ConfigManager_1.ConfigManager.DrinksConfig.GetBatching(o)
                    .Flavor) n[a] = n[a] + h;
        return n
    }
    UpdateBase(i, t) {
        if (this.Data) {
            this.Data.DrinkBase[i] = t;
            for (let t = i + 1; t < this.Data.DrinkBase.length; t++) this.Data.DrinkBase[t] = 0
        }
    }
    UpdateBatching(t) {
        if (this.Data && !(2 < t.size)) {
            var i = [];
            for (const e of t) i.push(e);
            this.Data.Batching = i
        }
    }
    UpdateOrnament(t) {
        var i, e;
        this.Data && (this.Data.Ornament = t, i = ModelManager_1.ModelManager.DrinksModel.GetSceneController(), e =
            ModelManager_1.ModelManager.DrinksModel.GetRoleId(), i.OnSetOrnament(t, e))
    }
    GetCurStep() {
        return this.CurStep
    }
    EnterNextStep() {
        this.CurStep = nextStep[this.CurStep]
    }
    BackToPrevStep() {
        1 === this.CurStep ? (this.SelectedEndMap.set(0, !1), this.UpdateBase(0, this.GetDrinkBaseShowId(this.Data
                .DrinkBase[0]))) : 2 === this.CurStep ? (this.SelectedEndMap.set(1, !1), this.UpdateBatching(
                new Set), this.UpdateBase(1, this.GetDrinkBaseShowId(this.Data.DrinkBase[1]))) : 4 === this
            .CurStep && (this.UpdateOrnament(0), this.SelectedEndMap.set(2, !1)), ModelManager_1.ModelManager
            .DrinksModel.GetSceneController()
            .OnBackToBeforeOrnament(), this.CurStep = prevStep[this.CurStep], this.UpdateFlavorValue()
    }
    RestartGame() {
        var t;
        this.Data.DrinkBase = [0, 0], this.Data.Ornament = 0, this.Data.Batching = void 0, this.CurStep = 0,
            ModelManager_1.ModelManager.DrinksModel.GetSceneController()
            .OnBackToBeforeOrnament();
        for ([t] of this.SelectedEndMap) this.SelectedEndMap.set(t, !1);
        this.UpdateFlavorValue()
    }
    GetDrinkBaseShowId(t) {
        return ModelManager_1.ModelManager.DrinksModel.GetDrinksByBaseId(t)
            .GetMenuBaseId()
    }
    GetDialogBubbleInfo(t) {
        if (4 !== this.CurStep || 0 !== t) {
            var i = {
                ConfigId: "",
                IsLike: !1
            };
            for (const g of this.GetRequireConfig()
                    .RoleLikeSetting) {
                var e, r, s, a, h = ConfigManager_1.ConfigManager.DrinksConfig.GetRoleLikeDrink(g);
                if (this.CurStep <= 1) {
                    var n, o, f = ModelManager_1.ModelManager.DrinksModel.GetDrinksByBaseId(t)
                        .Id;
                    for (const _ of h.LinkDrinkBase)
                        if (f === _) return n = h.LikeStatus ? BUBBLE_DRINK_LIKE : BUBBLE_DRINK_DISLIKE, o = this
                            .Azf(), i.ConfigId = StringUtils_1.StringUtils.Format(n, String(this.RoleId), o), i
                            .IsLike = h.LikeStatus, i
                } else if (2 === this.CurStep) {
                    for (const l of h.LinkBatching)
                        if (l === t) return e = h.LikeStatus ? BUBBLE_DRINK_LIKE : BUBBLE_DRINK_DISLIKE, r = this
                            .Azf(), i.ConfigId = StringUtils_1.StringUtils.Format(e, String(this.RoleId), r), i
                            .IsLike = h.LikeStatus, i
                } else
                    for (const M of h.LinkOrnament)
                        if (M === t) return s = h.LikeStatus ? BUBBLE_DRINK_LIKE : BUBBLE_DRINK_DISLIKE, a = this
                            .Azf(), i.ConfigId = StringUtils_1.StringUtils.Format(s, String(this.RoleId), a), i
                            .IsLike = h.LikeStatus, i
            }
        }
    }
    GetDialogHintBubbleInfo() {
        if (4 === this.CurStep) return this.HDg()
    }
    HDg() {
        let t = "";
        for (const e of ConfigManager_1.ConfigManager.DrinksConfig.GetRequireList(this.RequireId)
                .RoleLikeSetting) {
            var i = ConfigManager_1.ConfigManager.DrinksConfig.GetRoleLikeDrink(e);
            "" !== i.OrnamentHintId && (t = i.OrnamentHintId)
        }
        if ("" !== t) return {
            ConfigId: t,
            IsLike: !0
        }
    }
    UpdateStepEnd(t, i) {
        this.SelectedEndMap.set(t, i)
    }
    h3g() {
        this.RandomSort.length = 0, this.RandomSort = MathUtils_1.MathUtils.Shuffle([1, 2, 3])
    }
    Azf() {
        0 === this.RandomSort.length && this.h3g();
        var t = this.RandomSort.shift();
        return String(t)
    }
}
exports.DrinksData = DrinksData;
//# sourceMappingURL=DrinksData.js.map
