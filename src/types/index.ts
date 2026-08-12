export interface BolnaClientOptions {
  /**
   * Your Bolna API key
   */
  apiKey: string;
  /**
   * Optional base URL for the API. Defaults to production API.
   */
  baseUrl?: string;
  /**
   * Optional API version. Defaults to 'v2'.
   */
  apiVersion?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  // Adjust based on the actual Bolna API response structure
}

export interface IngestSourceConfig {
  source_type: 'api' | 'csv' | 'google_sheet';
  source_url?: string | null;
  source_auth_token?: string | null;
  source_name?: string | null;
}

export interface AgentPrompt {
  task_1?: {
    system_prompt: string;
  };
}

export interface SimpleLlmAgent {
  agent_flow_type?: 'streaming';
  provider?: string;
  family?: string;
  model?: string;
  summarization_details?: string | null;
  extraction_details?: string | null;
  max_tokens?: number;
  presence_penalty?: number;
  frequency_penalty?: number;
  base_url?: string;
  top_p?: number;
  min_p?: number;
  top_k?: number;
  temperature?: number;
  request_json?: boolean;
}

export interface LanceDbConfig {
  vector_id?: string;
  vector_ids?: string[];
}

export interface VectorStore {
  provider?: 'lancedb';
  provider_config?: LanceDbConfig;
}

export interface KnowledgebaseAgent extends SimpleLlmAgent {
  vector_store?: VectorStore;
}

export interface Route {
  route_name: string;
  utterances: string[];
  response: string | string[];
  score_threshold?: number;
}

export interface Routes {
  embedding_model?: string;
  routes?: Route[];
}

export interface LlmAgentV2 {
  agent_type?: 'simple_llm_agent' | 'knowledgebase_agent';
  agent_flow_type?: 'streaming';
  routes?: Routes;
  llm_config?: SimpleLlmAgent | KnowledgebaseAgent;
}

export interface ElevenLabsConfig {
  voice: 'Nila' | string;
  voice_id: 'V9LCAAi4tTlqe9JadbCo' | string;
  model: 'eleven_turbo_v2_5' | 'eleven_flash_v2_5' | string;
}

export interface PollyConfig {
  voice: 'Matthew' | string;
  engine: 'generative' | string;
  sampling_rate?: '8000' | '16000';
  language: 'en-US' | string;
}

export interface DeepgramConfig {
  voice: 'Asteria' | string;
  model: string;
  sampling_rate?: string;
}

export interface Synthesizer {
  provider: 'polly' | 'elevenlabs' | 'deepgram' | 'styletts';
  provider_config: ElevenLabsConfig | PollyConfig | DeepgramConfig;
  stream?: boolean;
  buffer_size?: number;
  audio_format?: 'wav';
}

export interface DeepgramTranscriberConfig {
  provider: 'deepgram';
  model: 'nova-3' | 'nova-2' | 'nova-2-meeting' | 'nova-2-phonecall' | 'nova-2-finance' | 'nova-2-conversationalai' | 'nova-2-medical' | 'nova-2-drivethru' | 'nova-2-automotive' | string;
  language: 'en' | 'hi' | 'es' | 'fr' | string;
  stream?: boolean;
  sampling_rate?: number;
  encoding?: 'linear16';
  endpointing?: number;
}

export interface BodhiTranscriberConfig {
  provider: 'bodhi';
  model: 'hi-general-v2-8khz' | 'kn-general-v2-8khz' | 'mr-general-v2-8khz' | 'ta-general-v2-8khz' | 'bn-general-v2-8khz' | string;
  stream?: boolean;
  sampling_rate?: number;
  encoding?: 'linear16';
  endpointing?: number;
  language: 'hi' | 'kn' | 'mr' | 'ta' | 'bn' | string;
}

export type Transcriber = DeepgramTranscriberConfig | BodhiTranscriberConfig;

export interface InputOutput {
  provider: 'twilio' | 'plivo' | 'exotel';
  format: 'wav';
}

export interface TransferCallTools {
  name: string;
  key?: 'transfer_call';
  description?: string;
  parameters?: {
    type?: string;
    properties?: {
      call_sid?: {
        type?: string;
        description?: string;
      };
    };
    required?: string[];
  };
}

export interface TransferCallToolParams {
  [key: string]: {
    method?: 'POST' | 'GET';
    url?: string | null;
    api_token?: string | null;
    param?: string;
  } | undefined;
}

export interface ApiTools {
  tools?: TransferCallTools[];
  tools_params?: TransferCallToolParams;
}

export interface MultilingualLanguageEntry {
  transcriber?: {
    language: string;
  };
  synthesizer: {
    provider: string;
    provider_config: any;
    buffer_size?: number | null;
  };
  system_prompt?: string | null;
  handoff_message?: string | null;
  agent_name?: string | null;
}

export interface MultilingualConfig {
  enabled: boolean;
  active_language?: string;
  languages: Record<string, MultilingualLanguageEntry>;
  switch_tool_description?: string | null;
}

export interface ToolsConfigV2 {
  llm_agent: LlmAgentV2;
  synthesizer: Synthesizer;
  transcriber: Transcriber;
  input: InputOutput;
  output: InputOutput;
  api_tools?: ApiTools | null;
  multilingual_config?: MultilingualConfig | null;
}

export interface Toolchain {
  execution: 'parallel' | 'sequential';
  pipelines: Array<Array<'transcriber' | 'llm' | 'synthesizer' | string>>;
}

export interface ConversationConfig {
  hangup_after_silence?: number;
  hangup_after_LLMCall?: boolean;
  incremental_delay?: number;
  number_of_words_for_interruption?: number;
  call_cancellation_prompt?: string | null;
  backchanneling?: boolean;
  backchanneling_message_gap?: number;
  backchanneling_start_delay?: number;
  ambient_noise?: boolean;
  ambient_noise_track?: string | null;
  call_terminate?: number;
  inbound_limit?: number;
  whitelist_phone_numbers?: string[] | null;
  disallow_unknown_numbers?: boolean;
  dtmf_enabled?: boolean;
  auto_reschedule?: boolean;
  welcome_message_delay?: number;
  noise_cancellation_level?: number | null;
  call_hangup_message?: string | Record<string, string> | null;
  check_if_user_online?: boolean;
  trigger_user_online_message_after?: number;
  voicemail?: boolean;
  voicemail_detection_duration?: number;
  voicemail_check_interval?: number;
  voicemail_min_transcript_length?: number;
  voicemail_detection_time?: number | null;
}

export interface TasksConfigV2 {
  task_type?: 'conversation' | 'extraction' | 'summarization';
  tools_config?: ToolsConfigV2;
  toolchain?: Toolchain;
  task_config?: ConversationConfig;
}

export interface CallingGuardrails {
  call_start_hour?: number;
  call_end_hour?: number;
}

export interface AgentV2 {
  id?: string;
  agent_name?: string;
  agent_type?: string;
  agent_status?: 'seeding' | 'processed';
  created_at?: string;
  updated_at?: string;
  tasks?: TasksConfigV2[];
  ingest_source_config?: IngestSourceConfig;
  agent_prompts?: AgentPrompt;
  agent_welcome_message?: string;
  webhook_url?: string;
  calling_guardrails?: CallingGuardrails;
  telephony_provider?: 'twilio' | 'plivo' | 'exotel' | 'vobiz' | 'sip-trunk' | 'default' | string;
}

export interface CreateAgentRequest {
  agent_config: Omit<AgentV2, 'id' | 'agent_status' | 'created_at' | 'updated_at' | 'agent_prompts'>;
  agent_prompts?: Record<string, AgentPrompt>;
}

export type UpdateAgentRequest = CreateAgentRequest;

export interface PatchAgentConfig {
  agent_name?: string;
  agent_welcome_message?: string;
  webhook_url?: string | null;
  ingest_source_config?: IngestSourceConfig;
  telephony_provider?: 'twilio' | 'plivo' | 'exotel' | 'vobiz' | 'sip-trunk' | 'default' | string;
  calling_guardrails?: CallingGuardrails;
  synthesizer?: Partial<Synthesizer>;
}

export interface PatchAgentRequest {
  agent_config?: PatchAgentConfig;
  agent_prompts?: Record<string, AgentPrompt>;
}

export interface AgentExecution {
  id: string;
  agent_id: string;
  batch_id?: string;
  conversation_duration?: number;
  total_cost?: number;
  status: 'scheduled' | 'queued' | 'rescheduled' | 'initiated' | 'ringing' | 'in-progress' | 'call-disconnected' | 'completed' | 'balance-low' | 'busy' | 'no-answer' | 'canceled' | 'failed' | 'stopped' | 'error';
  error_message?: string;
  answered_by_voice_mail?: boolean;
  transcript?: string;
  created_at?: string;
  updated_at?: string;
  cost_breakdown?: Record<string, number>;
  telephony_data?: Record<string, any>;
  transfer_call_data?: Record<string, any>;
  batch_run_details?: Record<string, any>;
  extracted_data?: Record<string, any> | null;
  context_details?: Record<string, any>;
}

export interface ListExecutionsParams {
  page?: number;
  limit?: number;
  status?: AgentExecution['status'];
  [key: string]: any;
}
