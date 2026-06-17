"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configEffectSaveByEffectId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    EffectSave_1 = require("../Config/EffectSave"),
    DB = "db_effectsave.db",
    FILE = "t.特效保留.xlsx",
    TABLE = "EffectSave",
    COMMAND = "select BinData from `EffectSave` where EffectId = ?",
    KEY_PREFIX = "EffectSaveByEffectId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configEffectSaveByEffectId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configEffectSaveByEffectId.GetConfig"),
    CONFIG_STAT_PREFIX = "configEffectSaveByEffectId.GetConfig(";
exports.configEffectSaveByEffectId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            f = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (o) {
                var n = KEY_PREFIX + `#${e})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (i) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (f = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["EffectId", e])) {
                n = void 0;
                if ([f, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["EffectId", e]),
                    f) {
                    const i = EffectSave_1.EffectSave.getRootAsEffectSave(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(n.buffer)));
                    return o && (f = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(f, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=EffectSaveByEffectId.js.map
